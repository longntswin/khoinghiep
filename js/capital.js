/**
 * STARTUP MASTER - CAPITAL SELECTION
 * Handle capital level selection and CAPEX calculation
 */

// Global variable to store selected capital level
let selectedCapitalLevel = 'normal'; // Default to normal (300M)

/**
 * Select capital level
 */
function selectCapitalLevel(level) {
    selectedCapitalLevel = level;

    // Update UI
    document.querySelectorAll('.capital-option').forEach(option => {
        option.classList.remove('selected');
    });

    const selectedOption = document.querySelector(`[data-level="${level}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }

    // Recalculate and update CAPEX display
    updateCapexDisplay();
}

/**
 * Update CAPEX display based on selected capital level
 */
function updateCapexDisplay() {
    const capitalLevel = GAME_CONSTANTS.CAPITAL_LEVELS[selectedCapitalLevel];
    const model = MODELS[selectedModelType];

    if (!model || !capitalLevel) return;

    const initialCapital = capitalLevel.capital;
    const capex = model.capex ? model.capex.total : 0;
    const remainingCash = initialCapital - capex;

    // Update summary
    document.getElementById('capex-initial').textContent = formatCurrency(initialCapital);
    document.getElementById('capex-total').textContent = '-' + formatCurrency(capex);
    document.getElementById('capex-remaining').textContent = formatCurrency(remainingCash);

    // Calculate runway warning
    const monthlyBurn = model.fixedCost - (model.initialCustomers * (model.price - model.variableCost));
    const runway = monthlyBurn > 0 ? Math.floor(remainingCash / monthlyBurn) : 12;
    document.getElementById('capex-runway').textContent = runway + ' tháng';
}

/**
 * Get actual starting cash based on capital level and CAPEX
 */
function getActualStartingCash(modelType) {
    const capitalLevel = GAME_CONSTANTS.CAPITAL_LEVELS[selectedCapitalLevel];
    const model = MODELS[modelType];

    if (!model || !capitalLevel) {
        return GAME_CONSTANTS.INITIAL_CAPITAL;
    }

    const initialCapital = capitalLevel.capital;
    const capex = model.capex ? model.capex.total : 0;

    return initialCapital - capex;
}
