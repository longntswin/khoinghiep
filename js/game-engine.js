/**
 * STARTUP MASTER - GAME ENGINE
 * Core game logic and state management
 */

/**
 * Game Engine Class
 * Manages game state, turn processing, and game flow
 */
class GameEngine {

    /**
     * Initialize game with selected model
     * @param {string} modelType - Type of business model
     */
    constructor(modelType) {
        this.modelType = modelType;
        this.modelConfig = MODELS[modelType];

        if (!this.modelConfig) {
            throw new Error(`Invalid model type: ${modelType}`);
        }

        this.state = this.initializeState();
        this.history = [];
        this.currentBudget = null;
        this.eventsTriggered = [];
        this.minCashReached = this.state.cash;

        // Initialize Events Manager for random crises
        this.eventsManager = new EventsManager(this);

        // Track negative events
        this.negativeEventsCount = 0;
        this.totalCrisisCost = 0;
    }

    /**
     * Initialize game state
     * @returns {object} Initial game state
     */
    initializeState() {
        const config = this.modelConfig;

        // Calculate actual starting cash based on selected capital level and CAPEX
        const actualCash = typeof getActualStartingCash === 'function'
            ? getActualStartingCash(this.modelType)
            : (config.actualStartingCash || config.initialCash);

        // Get selected capital level
        const capitalLevel = typeof selectedCapitalLevel !== 'undefined' && GAME_CONSTANTS.CAPITAL_LEVELS[selectedCapitalLevel]
            ? GAME_CONSTANTS.CAPITAL_LEVELS[selectedCapitalLevel].capital
            : config.initialCash;

        return {
            // Model info
            model: this.modelType,
            modelName: config.displayName,

            // Time
            currentMonth: 1,

            // Financial
            cash: actualCash, // Cash SAU KHI TRỪ CAPEX
            initialCash: capitalLevel, // Vốn ban đầu theo level đã chọn
            capexSpent: config.capex ? config.capex.total : 0, // CAPEX đã chi
            monthlyRevenue: 0,
            monthlyExpenses: 0,
            monthlyProfit: 0,
            totalRevenue: 0,
            totalExpenses: 0,

            // Business metrics
            customers: config.initialCustomers,
            price: config.price,
            fixedCost: config.fixedCost,
            variableCost: config.variableCost,

            // Health metrics
            brand: config.brand,
            ops: config.ops,
            runway: 12,

            // Model-specific metrics
            ...config.specialMetrics,

            // Status
            isGameOver: false,
            won: false,
        };
    }

    /**
     * Process a turn with player's budget allocation
     * @param {object} budget - Budget allocation {marketing, hr, rd}
     */
    processTurn(budget) {
        // Save current state to history
        this.saveHistory();

        // Apply budget effects
        this.applyBudgetEffects(budget);

        // ===== THÊM RỦI RO VÀ THỰC TẾ =====

        // 1. Market volatility - khách hàng dao động
        this.state.customers = this.eventsManager.applyMarketVolatility(this.state.customers);

        // 2. Competitor pressure - mất khách do cạnh tranh
        this.state.customers = this.eventsManager.applyCompetitorPressure(this.state.customers);

        // 3. Inflation - chi phí tăng dần
        if (this.state.currentMonth % 3 === 0) { // Every 3 months
            this.state.fixedCost = this.eventsManager.applyInflation(this.state.fixedCost);
            this.state.variableCost = Math.floor(this.state.variableCost * 1.02);
        }

        // Calculate monthly financials
        this.calculateMonthlyFinancials(budget);

        // Apply model-specific logic
        this.applyModelSpecificLogic();

        // Update health metrics
        this.updateHealthMetrics();

        // Advance month
        this.state.currentMonth++;

        // Track minimum cash
        if (this.state.cash < this.minCashReached) {
            this.minCashReached = this.state.cash;
        }
    }

    /**
     * Apply budget allocation effects
     * @param {object} budget - Budget allocation
     */
    applyBudgetEffects(budget) {
        const { marketing, hr, rd } = budget;

        // Marketing effect: increase customers
        if (marketing > 0) {
            const newCustomers = FinancialCalculator.applyMarketingEffect(
                marketing,
                this.state.customers,
                this.state.marketingEfficiency || 50
            );
            this.state.customers += newCustomers;

            // Update CAC if applicable
            if (this.state.cac !== undefined) {
                this.state.cac = FinancialCalculator.calculateCAC(marketing, newCustomers);
            }
        }

        // HR effect: improve operations
        if (hr > 0) {
            const opsImprovement = FinancialCalculator.applyHREffect(hr, this.state.ops);
            this.state.ops = Math.min(100, this.state.ops + opsImprovement);
        }

        // R&D effect: improve product-market fit
        if (rd > 0) {
            const fitImprovement = FinancialCalculator.applyRDEffect(
                rd,
                this.state.productMarketFit || 50
            );

            if (this.state.productMarketFit !== undefined) {
                this.state.productMarketFit = Math.min(100, this.state.productMarketFit + fitImprovement);
            }

            // R&D also reduces churn for app model
            if (this.state.churnRate !== undefined) {
                this.state.churnRate = Math.max(0, this.state.churnRate - (fitImprovement / 2));
            }
        }
    }

    /**
     * Calculate monthly financials
     * @param {object} budget - Budget allocation
     */
    calculateMonthlyFinancials(budget) {
        const { marketing, hr, rd } = budget;
        const additionalExpenses = marketing + hr + rd;

        // Calculate revenue
        this.state.monthlyRevenue = FinancialCalculator.calculateRevenue(
            this.state.customers,
            this.state.price
        );

        // Calculate total costs
        this.state.monthlyExpenses = FinancialCalculator.calculateTotalCosts(
            this.state.fixedCost,
            this.state.variableCost,
            this.state.customers,
            additionalExpenses
        );

        // Add inventory cost for manufacturing model
        if (this.state.inventory !== undefined && this.state.inventoryCost !== undefined) {
            this.state.monthlyExpenses += FinancialCalculator.calculateInventoryCost(
                this.state.inventory,
                this.state.inventoryCost / this.state.inventory || 0
            );
        }

        // Calculate profit
        this.state.monthlyProfit = FinancialCalculator.calculateProfit(
            this.state.monthlyRevenue,
            this.state.monthlyExpenses
        );

        // Update cash
        this.state.cash += this.state.monthlyProfit;

        // Update totals
        this.state.totalRevenue += this.state.monthlyRevenue;
        this.state.totalExpenses += this.state.monthlyExpenses;

        // Calculate runway
        const burnRate = this.state.monthlyProfit < 0 ? Math.abs(this.state.monthlyProfit) : 0;
        this.state.runway = FinancialCalculator.calculateRunway(this.state.cash, burnRate);
    }

    /**
     * Apply model-specific logic
     */
    applyModelSpecificLogic() {
        switch (this.modelType) {
            case 'cafe-thien':
                this.applyCafeThienLogic();
                break;
            case 'workshop-nuoc-hoa':
                this.applyWorkshopLogic();
                break;
            case 'app-chan-nuoi':
                this.applyAppLogic();
                break;
            case 'san-xuat-cafe':
                this.applyManufacturingLogic();
                break;
        }
    }

    /**
     * Cafe Thien specific logic
     */
    applyCafeThienLogic() {
        // Silence score affects customer retention
        if (this.state.silenceScore < 50) {
            // Low silence score = lose customers
            const customersLost = Math.floor(this.state.customers * 0.05);
            this.state.customers -= customersLost;
        } else if (this.state.silenceScore > 80) {
            // High silence score = gain customers through word of mouth
            const customersGained = Math.floor(this.state.customers * 0.03);
            this.state.customers += customersGained;
        }

        // Ops affects service quality
        if (this.state.ops > 70) {
            this.state.brand += 1;
        }
    }

    /**
     * Workshop Nuoc Hoa specific logic
     */
    applyWorkshopLogic() {
        // High CAC hurts profitability
        if (this.state.cac > 600000) {
            this.state.brand -= 2;
        }

        // Marketing efficiency improves with brand
        if (this.state.brand > 70) {
            this.state.marketingEfficiency = Math.min(100, this.state.marketingEfficiency + 2);
        }
    }

    /**
     * App Chan Nuoi specific logic
     */
    applyAppLogic() {
        // Apply churn rate
        if (this.state.churnRate > 0) {
            const customersLost = Math.floor(this.state.customers * (this.state.churnRate / 100));
            this.state.customers = Math.max(0, this.state.customers - customersLost);
        }

        // Product-market fit affects growth
        if (this.state.productMarketFit > 70) {
            // Viral growth
            const organicGrowth = Math.floor(this.state.customers * 0.05);
            this.state.customers += organicGrowth;
            this.state.churnRate = Math.max(0, this.state.churnRate - 1);
        }

        // User base affects brand
        if (this.state.customers > 1000) {
            this.state.brand += 2;
        }
    }

    /**
     * San Xuat Cafe specific logic
     */
    applyManufacturingLogic() {
        // Update inventory
        const produced = this.state.customers; // Simplified: produce what we sell
        const sold = this.state.customers;
        this.state.inventory = Math.max(0, this.state.inventory + produced - sold);

        // Collect accounts receivable (simplified: 1/3 per month)
        if (this.state.accountsReceivable > 0) {
            const collected = Math.floor(this.state.accountsReceivable / 3);
            this.state.cash += collected;
            this.state.accountsReceivable -= collected;
        }

        // Distribution channels affect reach
        if (this.state.distributionChannels > 2) {
            const bonusCustomers = Math.floor(this.state.customers * 0.1);
            this.state.customers += bonusCustomers;
        }
    }

    /**
     * Update health metrics
     */
    updateHealthMetrics() {
        // Brand naturally decays slightly if not maintained
        this.state.brand = Math.max(0, this.state.brand - 0.5);

        // Ops improves with experience
        if (this.state.ops < 100) {
            this.state.ops += 0.5;
        }

        // Cap metrics at 100
        this.state.brand = Math.min(100, this.state.brand);
        this.state.ops = Math.min(100, this.state.ops);
    }

    /**
     * Get random event for current month
     * @returns {object|null} Event object or null
     */
    getRandomEvent() {
        // 70% chance of random negative event (CRISIS)
        if (Math.random() < 0.7) {
            const crisisEvent = this.eventsManager.checkRandomEvents();
            if (crisisEvent) {
                this.negativeEventsCount++;
                return crisisEvent;
            }
        }

        // 30% chance of story event (from data.js)
        const modelEvents = EVENTS[this.modelType];
        if (!modelEvents) return null;

        // Find events for current month that haven't been triggered
        const availableEvents = modelEvents.filter(event =>
            event.month === this.state.currentMonth &&
            !this.eventsTriggered.includes(event.id)
        );

        if (availableEvents.length === 0) return null;

        // Pick random event from available
        const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
        this.eventsTriggered.push(event.id);

        return event;
    }

    /**
     * Apply event effects to game state
     * @param {object} effects - Effects object from event choice
     */
    applyEventEffects(effects) {
        for (const [key, value] of Object.entries(effects)) {
            if (this.state.hasOwnProperty(key)) {
                this.state[key] += value;

                // Ensure non-negative values for certain metrics
                if (['customers', 'brand', 'ops', 'cash'].includes(key)) {
                    this.state[key] = Math.max(0, this.state[key]);
                }

                // Cap percentage-based metrics
                if (['brand', 'ops', 'silenceScore', 'productMarketFit'].includes(key)) {
                    this.state[key] = Math.min(100, this.state[key]);
                }
            }
        }
    }

    /**
     * Check if game has ended
     * @returns {object} Result object {ended, won, message}
     */
    checkGameEnd() {
        // Lose condition: out of cash
        if (this.state.cash <= 0) {
            this.state.isGameOver = true;
            this.state.won = false;
            return {
                ended: true,
                won: false,
                message: 'Bạn đã hết tiền! Startup của bạn phải đóng cửa.'
            };
        }

        // Win condition: survived 12 months with positive cash
        if (this.state.currentMonth > GAME_CONSTANTS.TOTAL_MONTHS) {
            this.state.isGameOver = true;
            this.state.won = true;

            const roi = this.getROI();
            let message = `Chúc mừng! Bạn đã vượt qua 12 tháng với ${FinancialCalculator.formatCurrency(this.state.cash)} còn lại.`;

            if (roi > 50) {
                message += ' Startup của bạn đang phát triển rất tốt!';
            } else if (roi > 0) {
                message += ' Bạn đang trên đà tăng trưởng!';
            } else {
                message += ' Tuy nhiên bạn cần cải thiện lợi nhuận.';
            }

            return {
                ended: true,
                won: true,
                message
            };
        }

        return {
            ended: false,
            won: false,
            message: ''
        };
    }

    /**
     * Save current state to history
     */
    saveHistory() {
        this.history.push({
            month: this.state.currentMonth,
            cash: this.state.cash,
            customers: this.state.customers,
            revenue: this.state.monthlyRevenue,
            profit: this.state.monthlyProfit,
            brand: this.state.brand,
            ops: this.state.ops,
        });
    }

    /**
     * Get average burn rate
     * @returns {number} Average monthly burn rate
     */
    getAverageBurnRate() {
        if (this.history.length === 0) return 0;

        const totalBurn = this.history.reduce((sum, record) => {
            return sum + (record.profit < 0 ? Math.abs(record.profit) : 0);
        }, 0);

        return Math.floor(totalBurn / this.history.length);
    }

    /**
     * Get ROI
     * @returns {number} ROI percentage
     */
    getROI() {
        return FinancialCalculator.calculateROI(
            this.state.cash,
            this.state.initialCash
        );
    }

    /**
     * Get total revenue
     * @returns {number} Total revenue earned
     */
    getTotalRevenue() {
        return this.state.totalRevenue;
    }

    /**
     * Get achievements earned
     * @returns {array} Array of achievement objects
     */
    getAchievements() {
        const earned = [];

        for (const achievement of ACHIEVEMENTS) {
            if (achievement.condition(this.state, this)) {
                earned.push(achievement);
            }
        }

        return earned;
    }

    /**
     * Get game summary
     * @returns {object} Summary object
     */
    getSummary() {
        return {
            model: this.state.modelName,
            monthsSurvived: this.state.currentMonth - 1,
            finalCash: this.state.cash,
            totalRevenue: this.state.totalRevenue,
            totalExpenses: this.state.totalExpenses,
            roi: this.getROI(),
            avgBurnRate: this.getAverageBurnRate(),
            achievements: this.getAchievements(),
            won: this.state.won,
        };
    }
}

// ============================================
// EXPORT
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameEngine;
}
