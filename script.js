document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const tempInput = document.getElementById('temperature');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const convertBtn = document.getElementById('convert-btn');
    const resultDisplay = document.getElementById('result');
    const swapBtn = document.getElementById('swap-units');
    const errorMsg = document.getElementById('error-msg');

    // Constants for Units
    const CELSIUS = 'celsius';
    const FAHRENHEIT = 'fahrenheit';
    const KELVIN = 'kelvin';

    // Helper: Valid input?
    function isValidInput(value) {
        return value !== '' && !isNaN(value);
    }

    // Helper: Format number
    function formatNumber(num) {
        // Fix to max 4 decimal places, remove trailing zeros
        return parseFloat(num.toFixed(4));
    }

    // Conversion Logic
    function convertTemperature() {
        const value = tempInput.value;
        
        // Validation
        if (!isValidInput(value)) {
            errorMsg.classList.add('show-error');
            resultDisplay.textContent = '---';
            return;
        } else {
            errorMsg.classList.remove('show-error');
        }

        const inputTemp = parseFloat(value);
        const from = fromUnit.value;
        const to = toUnit.value;
        let result = 0;
        let unitSymbol = '';

        if (from === to) {
            result = inputTemp;
        } else if (from === CELSIUS) {
            if (to === FAHRENHEIT) {
                result = (inputTemp * 9/5) + 32;
            } else if (to === KELVIN) {
                result = inputTemp + 273.15;
            }
        } else if (from === FAHRENHEIT) {
            if (to === CELSIUS) {
                result = (inputTemp - 32) * 5/9;
            } else if (to === KELVIN) {
                result = (inputTemp - 32) * 5/9 + 273.15;
            }
        } else if (from === KELVIN) {
            if (to === CELSIUS) {
                result = inputTemp - 273.15;
            } else if (to === FAHRENHEIT) {
                result = (inputTemp - 273.15) * 9/5 + 32;
            }
        }

        // Determine symbol
        switch (to) {
            case CELSIUS: unitSymbol = '°C'; break;
            case FAHRENHEIT: unitSymbol = '°F'; break;
            case KELVIN: unitSymbol = 'K'; break;
        }

        // Display
        resultDisplay.textContent = `${formatNumber(result)} ${unitSymbol}`;
    }

    // Event Listeners
    convertBtn.addEventListener('click', convertTemperature);

    // Swap functionality
    swapBtn.addEventListener('click', () => {
        const temp = fromUnit.value;
        fromUnit.value = toUnit.value;
        toUnit.value = temp;
        
        // Add a nice rotation animation
        swapBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            swapBtn.style.transform = '';
        }, 300);

        // Optional: Auto convert on swap if there is a value
        if (isValidInput(tempInput.value)) {
            convertTemperature();
        }
    });

    // Handle Enter key
    tempInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            convertTemperature();
        }
    });

    // Auto-hide error on input
    tempInput.addEventListener('input', () => {
        if (errorMsg.classList.contains('show-error')) {
            errorMsg.classList.remove('show-error');
        }
    });
});
