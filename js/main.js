/**
 * STARTUP MASTER - MAIN JAVASCRIPT
 * UI Controller & Navigation
 */

// ============================================
// SCREEN MANAGEMENT
// ============================================

/**
 * Show a specific screen and hide others
 */
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

/**
 * Show welcome screen
 */
function showWelcome() {
    showScreen('welcome-screen');
}

/**
 * Show model selection screen
 */
function showModelSelection() {
    showScreen('model-selection-screen');
}

/**
 * Show game screen
 */
function showGameScreen() {
    showScreen('game-screen');
}

// ============================================
// MODEL SELECTION
// ============================================

let selectedModelType = null;

/**
 * Select a business model
 */
function selectModel(modelType) {
    selectedModelType = modelType;

    // Remove previous selection
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked card
    const selectedCard = document.querySelector(`[data-model="${modelType}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }

    // Wait a bit for visual feedback, then show CAPEX modal
    setTimeout(() => {
        showCapexModal(modelType);
    }, 500);
}

/**
 * Show CAPEX breakdown modal
 */
function showCapexModal(modelType) {
    const model = MODELS[modelType];
    if (!model || !model.capex) {
        // No CAPEX, start game directly
        startGame(modelType);
        return;
    }

    const capex = model.capex;

    // Populate CAPEX breakdown
    const breakdownHTML = Object.entries(capex)
        .filter(([key]) => key !== 'total')
        .map(([key, value]) => {
            const labels = {
                renovation: '🏗️ Sửa sang, trang trí',
                equipment: '⚙️ Thiết bị, máy móc',
                licenses: '📄 Giấy phép kinh doanh',
                initialInventory: '📦 Nguyên liệu ban đầu',
                marketing: '📢 Marketing khai trương',
                development: '💻 Phát triển sản phẩm',
                infrastructure: '🌐 Hạ tầng công nghệ',
                factory: '🏭 Nhà máy, xưởng sản xuất',
                packaging: '📦 Bao bì, nhãn mác',
                initialMarketing: '📢 Marketing khai trương'
            };

            return `
                <div class="capex-item">
                    <span class="capex-label">${labels[key] || key}</span>
                    <span class="capex-value">-${formatCurrency(value)}</span>
                </div>
            `;
        })
        .join('');

    document.getElementById('capex-breakdown').innerHTML = breakdownHTML;

    // Update display with selected capital level
    updateCapexDisplay();

    // Show modal
    document.getElementById('capex-modal').classList.add('active');
}

/**
 * Confirm CAPEX and start game
 */
function confirmCapexAndStart() {
    // Hide CAPEX modal
    document.getElementById('capex-modal').classList.remove('active');

    // Start game
    if (selectedModelType) {
        startGame(selectedModelType);
    }
}

/**
 * Start the game with selected model
 */
function startGame(modelType) {
    if (!modelType) {
        alert('Vui lòng chọn một mô hình kinh doanh!');
        return;
    }

    // Initialize game engine with selected model
    if (typeof GameEngine !== 'undefined') {
        window.gameEngine = new GameEngine(modelType);
        showGameScreen();
        updateUI();
    } else {
        console.error('GameEngine not loaded yet');
    }
}

// ============================================
// UI UPDATES
// ============================================

/**
 * Update all UI elements with current game state
 */
function updateUI() {
    if (!window.gameEngine) return;

    const state = window.gameEngine.state;

    // Update company name
    const companyName = document.getElementById('company-name');
    if (companyName) {
        companyName.textContent = getModelDisplayName(state.model);
    }

    // Update month
    updateElement('current-month', state.currentMonth);
    updateElement('event-month', state.currentMonth);

    // Update quick stats
    updateCurrency('quick-cash', state.cash);
    updateCurrency('quick-revenue', state.monthlyRevenue || 0);

    // Update health bars
    updateHealthBar('cash', state.cash, state.initialCash);
    updateHealthBar('brand', state.brand, 100);
    updateHealthBar('ops', state.ops, 100);
    updateHealthBar('runway', state.runway, 12);

    // Update financial panel
    updateElement('customers', state.customers || 0);
    updateCurrency('avg-price', state.price || 0);
    updateCurrency('revenue', state.monthlyRevenue || 0);
    updateCurrency('fixed-cost', state.fixedCost || 0);
    updateCurrency('variable-cost', state.variableCost || 0);
    updateCurrency('profit', state.monthlyProfit || 0);

    // Update budget sliders
    updateBudgetUI();
}

/**
 * Update a text element
 */
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

/**
 * Update currency display
 */
function updateCurrency(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = formatCurrency(value);
    }
}

/**
 * Update health bar
 */
function updateHealthBar(type, current, max) {
    const bar = document.getElementById(`${type}-bar`);
    const valueDisplay = document.getElementById(`${type}-value`);

    if (!bar) return;

    let percentage = (current / max) * 100;
    percentage = Math.max(0, Math.min(100, percentage));

    bar.style.width = percentage + '%';

    // Update value display
    if (valueDisplay) {
        if (type === 'cash') {
            valueDisplay.textContent = formatCurrency(current);
        } else if (type === 'runway') {
            valueDisplay.textContent = `${Math.floor(current)} tháng`;
        } else {
            valueDisplay.textContent = `${Math.floor(current)}/100`;
        }
    }

    // Add warning/danger classes
    bar.classList.remove('warning', 'danger');
    if (percentage < 30) {
        bar.classList.add('danger');
    } else if (percentage < 50) {
        bar.classList.add('warning');
    }
}

/**
 * Update budget UI
 */
function updateBudgetUI() {
    const marketingSlider = document.getElementById('marketing-budget');
    const hrSlider = document.getElementById('hr-budget');
    const rdSlider = document.getElementById('rd-budget');

    if (marketingSlider) {
        updateCurrency('marketing-value', parseInt(marketingSlider.value));
    }
    if (hrSlider) {
        updateCurrency('hr-value', parseInt(hrSlider.value));
    }
    if (rdSlider) {
        updateCurrency('rd-value', parseInt(rdSlider.value));
    }

    // Calculate total
    const total = (parseInt(marketingSlider?.value || 0)) +
        (parseInt(hrSlider?.value || 0)) +
        (parseInt(rdSlider?.value || 0));

    updateCurrency('total-budget', total);

    if (window.gameEngine) {
        const remaining = window.gameEngine.state.cash - total;
        updateCurrency('remaining-budget', remaining);
    }
}

// ============================================
// GAME ACTIONS
// ============================================

/**
 * Confirm budget allocation
 */
function confirmBudget() {
    if (!window.gameEngine) return;

    const marketing = parseInt(document.getElementById('marketing-budget').value);
    const hr = parseInt(document.getElementById('hr-budget').value);
    const rd = parseInt(document.getElementById('rd-budget').value);

    const budget = { marketing, hr, rd };

    // Check if budget exceeds cash
    const total = marketing + hr + rd;
    if (total > window.gameEngine.state.cash) {
        alert('Ngân sách vượt quá số tiền hiện có!');
        return;
    }

    // Store budget for this turn
    window.gameEngine.currentBudget = budget;

    // Disable budget controls
    document.getElementById('marketing-budget').disabled = true;
    document.getElementById('hr-budget').disabled = true;
    document.getElementById('rd-budget').disabled = true;
    document.querySelector('.budget-panel .btn-primary').disabled = true;

    // Enable next turn button
    document.getElementById('next-turn-btn').disabled = false;

    alert('Ngân sách đã được xác nhận! Bấm "Kết thúc tháng này" để tiếp tục.');
}

/**
 * Process next turn
 */
function nextTurn() {
    if (!window.gameEngine) return;

    // Check if budget was confirmed
    if (!window.gameEngine.currentBudget) {
        alert('Vui lòng xác nhận ngân sách trước!');
        return;
    }

    // Process the turn
    window.gameEngine.processTurn(window.gameEngine.currentBudget);

    // Check for random event
    const event = window.gameEngine.getRandomEvent();
    if (event) {
        showEvent(event);
    } else {
        // No event, just update UI and continue
        finishTurn();
    }
}

/**
 * Finish turn after event (or no event)
 */
function finishTurn() {
    // Re-enable budget controls for next turn
    document.getElementById('marketing-budget').disabled = false;
    document.getElementById('hr-budget').disabled = false;
    document.getElementById('rd-budget').disabled = false;
    document.querySelector('.budget-panel .btn-primary').disabled = false;
    document.getElementById('next-turn-btn').disabled = true;

    // Clear current budget
    window.gameEngine.currentBudget = null;

    // Update UI
    updateUI();

    // Check win/lose conditions
    checkGameEnd();
}

/**
 * Check if game has ended
 */
function checkGameEnd() {
    if (!window.gameEngine) return;

    const result = window.gameEngine.checkGameEnd();

    if (result.ended) {
        showGameOver(result);
    }
}

// ============================================
// EVENT SYSTEM
// ============================================

/**
 * Show event modal
 */
function showEvent(event) {
    const modal = document.getElementById('event-modal');

    // Populate event details
    document.getElementById('event-title').textContent = event.title;
    document.getElementById('event-description').textContent = event.description;

    // Choice A
    document.getElementById('choice-a-text').textContent = event.choices[0].text;
    document.getElementById('choice-a-effects').innerHTML = formatEffects(event.choices[0].effects);

    // Choice B
    document.getElementById('choice-b-text').textContent = event.choices[1].text;
    document.getElementById('choice-b-effects').innerHTML = formatEffects(event.choices[1].effects);

    // Store event for later
    window.currentEvent = event;

    // Show modal
    modal.classList.add('active');
}

/**
 * Make a choice in event
 */
function makeChoice(choice) {
    if (!window.currentEvent || !window.gameEngine) return;

    const choiceIndex = choice === 'A' ? 0 : 1;
    const selectedChoice = window.currentEvent.choices[choiceIndex];

    // Apply effects
    window.gameEngine.applyEventEffects(selectedChoice.effects);

    // Hide modal
    document.getElementById('event-modal').classList.remove('active');

    // Clear current event
    window.currentEvent = null;

    // Finish turn
    finishTurn();
}

/**
 * Format effects for display
 */
function formatEffects(effects) {
    const effectsArray = [];

    for (const [key, value] of Object.entries(effects)) {
        const sign = value > 0 ? '+' : '';
        const displayValue = key.includes('cash') || key.includes('cost') || key.includes('revenue')
            ? formatCurrency(value)
            : value;

        const label = getEffectLabel(key);
        const color = value > 0 ? 'positive' : 'negative';

        effectsArray.push(`<div class="effect-item ${color}">${label}: ${sign}${displayValue}</div>`);
    }

    return effectsArray.join('');
}

/**
 * Get human-readable label for effect
 */
function getEffectLabel(key) {
    const labels = {
        cash: 'Tiền mặt',
        brand: 'Thương hiệu',
        ops: 'Vận hành',
        customers: 'Khách hàng',
        price: 'Giá bán',
        fixedCost: 'Chi phí cố định',
        variableCost: 'Chi phí biến đổi'
    };

    return labels[key] || key;
}

// ============================================
// GAME OVER
// ============================================

/**
 * Show game over modal
 */
function showGameOver(result) {
    const modal = document.getElementById('gameover-modal');
    const header = document.getElementById('result-header');

    // Update header based on win/lose
    if (result.won) {
        header.classList.add('win');
        document.getElementById('result-icon').textContent = '🎉';
        document.getElementById('result-title').textContent = 'Chúc mừng!';
        document.getElementById('result-subtitle').textContent = result.message;
    } else {
        header.classList.remove('win');
        document.getElementById('result-icon').textContent = '💔';
        document.getElementById('result-title').textContent = 'Phá sản!';
        document.getElementById('result-subtitle').textContent = result.message;
    }

    // Update stats
    const state = window.gameEngine.state;
    document.getElementById('months-survived').textContent = state.currentMonth;
    document.getElementById('avg-burn-rate').textContent = formatCurrency(window.gameEngine.getAverageBurnRate());
    document.getElementById('roi').textContent = window.gameEngine.getROI().toFixed(1) + '%';
    document.getElementById('total-revenue').textContent = formatCurrency(window.gameEngine.getTotalRevenue());

    // Show achievements
    const achievements = window.gameEngine.getAchievements();
    const achievementsContainer = document.getElementById('achievements');
    achievementsContainer.innerHTML = achievements.map(achievement =>
        `<div class="achievement-badge">${achievement.icon} ${achievement.name}</div>`
    ).join('');

    // Show modal
    modal.classList.add('active');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format number as Vietnamese currency
 */
function formatCurrency(amount) {
    if (amount === 0) return '0 ₫';

    const absAmount = Math.abs(amount);
    let formatted;

    if (absAmount >= 1000000) {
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
 * Get display name for model
 */
function getModelDisplayName(modelType) {
    const names = {
        'cafe-thien': 'Cafe Thiền',
        'workshop-nuoc-hoa': 'Workshop Nước hoa',
        'app-chan-nuoi': 'App Chăn nuôi',
        'san-xuat-cafe': 'Sản xuất Cafe gói'
    };

    return names[modelType] || 'Startup của bạn';
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Simulate loading
    setTimeout(() => {
        showWelcome();
    }, 2000);

    // Budget slider listeners
    const marketingSlider = document.getElementById('marketing-budget');
    const hrSlider = document.getElementById('hr-budget');
    const rdSlider = document.getElementById('rd-budget');

    if (marketingSlider) {
        marketingSlider.addEventListener('input', updateBudgetUI);
    }
    if (hrSlider) {
        hrSlider.addEventListener('input', updateBudgetUI);
    }
    if (rdSlider) {
        rdSlider.addEventListener('input', updateBudgetUI);
    }

    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
});

// ============================================
// EXPORT FOR OTHER MODULES
// ============================================

window.UI = {
    showScreen,
    showWelcome,
    showModelSelection,
    showGameScreen,
    updateUI,
    updateHealthBar,
    showEvent,
    showGameOver,
    formatCurrency
};
