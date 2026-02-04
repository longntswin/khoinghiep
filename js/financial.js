/**
 * STARTUP MASTER - FINANCIAL CALCULATOR
 * Core financial formulas and calculations
 */

/**
 * Financial Calculator Class
 * Handles all financial calculations for the game
 */
class FinancialCalculator {

    /**
     * Calculate monthly cash flow
     * Formula: CF = (Q × P) - [FC + (Q × VC) + M + E]
     * 
     * @param {number} Q - Quantity (number of customers)
     * @param {number} P - Price per customer
     * @param {number} FC - Fixed costs
     * @param {number} VC - Variable cost per customer
     * @param {number} M - Marketing budget
     * @param {number} E - Additional expenses
     * @returns {number} Cash flow for the month
     */
    static calculateCashFlow(Q, P, FC, VC, M = 0, E = 0) {
        const revenue = Q * P;
        const variableCosts = Q * VC;
        const totalCosts = FC + variableCosts + M + E;
        const cashFlow = revenue - totalCosts;

        return Math.floor(cashFlow);
    }

    /**
     * Calculate revenue
     * 
     * @param {number} customers - Number of customers
     * @param {number} price - Price per customer
     * @returns {number} Total revenue
     */
    static calculateRevenue(customers, price) {
        return Math.floor(customers * price);
    }

    /**
     * Calculate total costs
     * 
     * @param {number} fixedCost - Fixed costs
     * @param {number} variableCost - Variable cost per unit
     * @param {number} quantity - Quantity sold
     * @param {number} additionalCosts - Additional costs (marketing, etc.)
     * @returns {number} Total costs
     */
    static calculateTotalCosts(fixedCost, variableCost, quantity, additionalCosts = 0) {
        return Math.floor(fixedCost + (variableCost * quantity) + additionalCosts);
    }

    /**
     * Calculate profit
     * 
     * @param {number} revenue - Total revenue
     * @param {number} costs - Total costs
     * @returns {number} Profit (can be negative)
     */
    static calculateProfit(revenue, costs) {
        return Math.floor(revenue - costs);
    }

    /**
     * Calculate runway (months remaining)
     * 
     * @param {number} cash - Current cash
     * @param {number} burnRate - Monthly burn rate
     * @returns {number} Months of runway remaining
     */
    static calculateRunway(cash, burnRate) {
        if (burnRate <= 0) {
            return 999; // Infinite runway if profitable
        }
        return Math.max(0, Math.floor(cash / burnRate));
    }

    /**
     * Calculate burn rate
     * 
     * @param {number} revenue - Monthly revenue
     * @param {number} costs - Monthly costs
     * @returns {number} Monthly burn rate (negative if profitable)
     */
    static calculateBurnRate(revenue, costs) {
        return Math.floor(costs - revenue);
    }

    /**
     * Calculate ROI (Return on Investment)
     * 
     * @param {number} currentValue - Current value
     * @param {number} initialInvestment - Initial investment
     * @returns {number} ROI percentage
     */
    static calculateROI(currentValue, initialInvestment) {
        if (initialInvestment === 0) return 0;
        return ((currentValue - initialInvestment) / initialInvestment) * 100;
    }

    /**
     * Calculate break-even point (in units)
     * 
     * @param {number} fixedCosts - Fixed costs
     * @param {number} pricePerUnit - Price per unit
     * @param {number} variableCostPerUnit - Variable cost per unit
     * @returns {number} Break-even quantity
     */
    static calculateBreakEven(fixedCosts, pricePerUnit, variableCostPerUnit) {
        const contributionMargin = pricePerUnit - variableCostPerUnit;
        if (contributionMargin <= 0) return Infinity;
        return Math.ceil(fixedCosts / contributionMargin);
    }

    /**
     * Calculate contribution margin
     * 
     * @param {number} price - Price per unit
     * @param {number} variableCost - Variable cost per unit
     * @returns {number} Contribution margin
     */
    static calculateContributionMargin(price, variableCost) {
        return price - variableCost;
    }

    /**
     * Calculate contribution margin ratio
     * 
     * @param {number} price - Price per unit
     * @param {number} variableCost - Variable cost per unit
     * @returns {number} Contribution margin ratio (percentage)
     */
    static calculateContributionMarginRatio(price, variableCost) {
        if (price === 0) return 0;
        return ((price - variableCost) / price) * 100;
    }

    /**
     * Calculate Customer Acquisition Cost (CAC)
     * 
     * @param {number} marketingSpend - Total marketing spend
     * @param {number} newCustomers - Number of new customers acquired
     * @returns {number} CAC
     */
    static calculateCAC(marketingSpend, newCustomers) {
        if (newCustomers === 0) return 0;
        return Math.floor(marketingSpend / newCustomers);
    }

    /**
     * Calculate Customer Lifetime Value (LTV)
     * 
     * @param {number} avgRevPerCustomer - Average revenue per customer
     * @param {number} retentionMonths - Average months customer stays
     * @returns {number} LTV
     */
    static calculateLTV(avgRevPerCustomer, retentionMonths) {
        return Math.floor(avgRevPerCustomer * retentionMonths);
    }

    /**
     * Calculate churn rate
     * 
     * @param {number} customersLost - Customers lost
     * @param {number} totalCustomers - Total customers at start
     * @returns {number} Churn rate (percentage)
     */
    static calculateChurnRate(customersLost, totalCustomers) {
        if (totalCustomers === 0) return 0;
        return (customersLost / totalCustomers) * 100;
    }

    /**
     * Calculate retention rate
     * 
     * @param {number} customersRetained - Customers retained
     * @param {number} totalCustomers - Total customers at start
     * @returns {number} Retention rate (percentage)
     */
    static calculateRetentionRate(customersRetained, totalCustomers) {
        if (totalCustomers === 0) return 0;
        return (customersRetained / totalCustomers) * 100;
    }

    /**
     * Apply marketing effect on customer acquisition
     * 
     * @param {number} marketingBudget - Marketing budget
     * @param {number} baseCustomers - Base customers without marketing
     * @param {number} efficiency - Marketing efficiency (0-100)
     * @returns {number} New customers from marketing
     */
    static applyMarketingEffect(marketingBudget, baseCustomers, efficiency = 50) {
        // Simple model: every 1 million VND brings X customers based on efficiency
        const efficiencyMultiplier = efficiency / 50; // 50 is baseline
        const customersPerMillion = 10 * efficiencyMultiplier;
        const newCustomers = (marketingBudget / 1000000) * customersPerMillion;

        return Math.floor(newCustomers);
    }

    /**
     * Apply HR investment effect on operations
     * 
     * @param {number} hrBudget - HR budget
     * @param {number} currentOps - Current operations score
     * @returns {number} Operations improvement
     */
    static applyHREffect(hrBudget, currentOps) {
        // Every 5 million improves ops by 1 point, diminishing returns
        const improvement = (hrBudget / 5000000) * (1 - currentOps / 150);
        return Math.floor(improvement);
    }

    /**
     * Apply R&D investment effect
     * 
     * @param {number} rdBudget - R&D budget
     * @param {number} currentProductFit - Current product-market fit
     * @returns {number} Product-market fit improvement
     */
    static applyRDEffect(rdBudget, currentProductFit) {
        // Every 10 million improves product-market fit by 1 point
        const improvement = (rdBudget / 10000000) * (1 - currentProductFit / 150);
        return Math.floor(improvement);
    }

    /**
     * Calculate inventory cost
     * 
     * @param {number} inventory - Inventory units
     * @param {number} costPerUnit - Storage cost per unit per month
     * @returns {number} Total inventory cost
     */
    static calculateInventoryCost(inventory, costPerUnit) {
        return Math.floor(inventory * costPerUnit);
    }

    /**
     * Calculate accounts receivable impact
     * 
     * @param {number} accountsReceivable - Money owed
     * @param {number} monthsDelay - Months until payment
     * @returns {object} Impact on cash flow
     */
    static calculateARImpact(accountsReceivable, monthsDelay) {
        return {
            lockedCash: accountsReceivable,
            monthsUntilPayment: monthsDelay,
            opportunityCost: Math.floor(accountsReceivable * 0.01 * monthsDelay) // 1% per month
        };
    }

    /**
     * Calculate health score (0-100)
     * 
     * @param {object} state - Game state
     * @returns {number} Overall health score
     */
    static calculateHealthScore(state) {
        const cashScore = Math.min(100, (state.cash / state.initialCash) * 100);
        const brandScore = state.brand;
        const opsScore = state.ops;
        const runwayScore = Math.min(100, (state.runway / 12) * 100);

        const healthScore = (cashScore + brandScore + opsScore + runwayScore) / 4;
        return Math.floor(healthScore);
    }

    /**
     * Determine financial status
     * 
     * @param {number} cash - Current cash
     * @param {number} initialCash - Initial cash
     * @returns {string} Status: 'excellent', 'good', 'warning', 'danger'
     */
    static getFinancialStatus(cash, initialCash) {
        const ratio = cash / initialCash;

        if (ratio > 1.5) return 'excellent';
        if (ratio > 0.8) return 'good';
        if (ratio > 0.3) return 'warning';
        return 'danger';
    }

    /**
     * Calculate growth rate
     * 
     * @param {number} current - Current value
     * @param {number} previous - Previous value
     * @returns {number} Growth rate (percentage)
     */
    static calculateGrowthRate(current, previous) {
        if (previous === 0) return 0;
        return ((current - previous) / previous) * 100;
    }

    /**
     * Apply random market fluctuation
     * 
     * @param {number} baseValue - Base value
     * @param {number} volatility - Volatility percentage (0-100)
     * @returns {number} Fluctuated value
     */
    static applyMarketFluctuation(baseValue, volatility = 10) {
        const fluctuation = (Math.random() - 0.5) * 2 * (volatility / 100);
        return Math.floor(baseValue * (1 + fluctuation));
    }

    /**
     * Calculate tax (simplified)
     * 
     * @param {number} profit - Profit
     * @param {number} taxRate - Tax rate (percentage)
     * @returns {number} Tax amount
     */
    static calculateTax(profit, taxRate = 20) {
        if (profit <= 0) return 0;
        return Math.floor(profit * (taxRate / 100));
    }

    /**
     * Format number as Vietnamese currency
     * 
     * @param {number} amount - Amount
     * @returns {string} Formatted currency
     */
    static formatCurrency(amount) {
        if (amount === 0) return '0 ₫';

        const absAmount = Math.abs(amount);
        let formatted;

        if (absAmount >= 1000000000) {
            formatted = (absAmount / 1000000000).toFixed(2) + ' tỷ';
        } else if (absAmount >= 1000000) {
            formatted = (absAmount / 1000000).toFixed(1) + ' triệu';
        } else if (absAmount >= 1000) {
            formatted = (absAmount / 1000).toFixed(0) + ' nghìn';
        } else {
            formatted = absAmount.toFixed(0);
        }

        formatted += ' ₫';

        return amount < 0 ? '-' + formatted : formatted;
    }

    /**
     * Validate financial decision
     * 
     * @param {number} cost - Cost of decision
     * @param {number} availableCash - Available cash
     * @returns {object} Validation result
     */
    static validateDecision(cost, availableCash) {
        const canAfford = cost <= availableCash;
        const remainingCash = availableCash - cost;
        const riskLevel = remainingCash < (availableCash * 0.2) ? 'high' :
            remainingCash < (availableCash * 0.5) ? 'medium' : 'low';

        return {
            canAfford,
            remainingCash,
            riskLevel,
            warning: riskLevel === 'high' ? 'Quyết định này sẽ tiêu tốn phần lớn tiền mặt!' : null
        };
    }
}

// ============================================
// EXPORT
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = FinancialCalculator;
}
