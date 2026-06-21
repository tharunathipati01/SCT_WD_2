const display = document.getElementById("display");
const history = document.getElementById("history");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
    history.textContent = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function squareRoot() {
    try {
        const value = parseFloat(display.value);

        if (value < 0) {
            throw new Error("Invalid Input");
        }

        history.textContent = `√(${value})`;
        display.value = Math.sqrt(value);
    } catch {
        display.value = "Error";
    }
}

function square() {
    try {
        const value = parseFloat(display.value);

        history.textContent = `(${value})²`;
        display.value = value * value;
    } catch {
        display.value = "Error";
    }
}

function calculate() {
    try {

        let expression = display.value;

        expression = expression.replace(/%/g, "/100");

        history.textContent = expression;

        const result = eval(expression);

        if (
            result === Infinity ||
            result === -Infinity ||
            isNaN(result)
        ) {
            throw Error();
        }

        display.value = result;

    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", ".", "%"].includes(key)
    ) {
        display.value += key;
    }

    else if (key === "Enter") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});