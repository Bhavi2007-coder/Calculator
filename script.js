// Store values shown on calculator
let currentValue = "0";
let previousValue = "";

// Get display elements
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

// Update screen values
function updateScreen() {
    currentDisplay.textContent = currentValue;
    previousDisplay.textContent = previousValue;
}

// Add number to display
function addNumber(number) {
    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else {
        currentValue += number;
    }
    updateScreen();
}

// Add operator (+, -, *, /)
function addOperator(operator) {
    previousValue = currentValue + " " + operator;
    currentValue = "0";
    updateScreen();
}

// Clear everything
function clearAll() {
    currentValue = "0";
    previousValue = "";
    updateScreen();
}

// Delete last digit
function deleteOne() {
    currentValue = currentValue.slice(0, -1);
    if (currentValue === "") currentValue = "0";
    updateScreen();
}

// Perform calculation
function calculate() {
    try {
        const expression = previousValue + " " + currentValue;
        const result = eval(expression);
        currentValue = result.toString();
        previousValue = "";
        updateScreen();
    } catch {
        currentValue = "Error";
        updateScreen();
    }
}
