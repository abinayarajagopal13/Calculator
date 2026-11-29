
let display = document.getElementById("display");

// Add numbers and operators
function addValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last entered character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        let expression = display.value;

        if (expression === "") {
            return;
        }

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid Expression");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid Calculation");
        }

        display.value = Number(result.toPrecision(12));

    } catch (error) {
        display.value = "Error";
    }
}
