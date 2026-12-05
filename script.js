const screen = document.getElementById("screen");
const historyDisplay = document.getElementById("history");

let expression = "";
let justCalculated = false;

function updateScreen() {
    screen.textContent = expression || "0";
}

function addValue(value) {
    if (justCalculated) {
        if (!"+-*/%".includes(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;

        if (currentNumber === "") {
            expression += "0";
        }
    }

    if ("+-*/%".includes(value)) {
        if (expression === "" && value !== "-") return;

        if ("+-*/%".includes(expression.slice(-1))) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateScreen();
}

function clearAll() {
    expression = "";
    historyDisplay.textContent = "";
    justCalculated = false;
    updateScreen();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateScreen();
}

function changeSign() {
    if (!expression) return;

    if (expression.startsWith("-")) {
        expression = expression.slice(1);
    } else {
        expression = "-" + expression;
    }

    justCalculated = false;
    updateScreen();
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        historyDisplay.textContent = expression + " =";

        expression = String(
            Number(result.toPrecision(12))
        );

        justCalculated = true;
        updateScreen();

    } catch (error) {
        screen.textContent = "Error";
        expression = "";
        justCalculated = false;
    }
}

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", function() {

        const value = this.dataset.value;
        const action = this.dataset.action;

        if (action === "clear") {
            clearAll();
        }
        else if (action === "delete") {
            deleteLast();
        }
        else if (action === "sign") {
            changeSign();
        }
        else if (action === "calculate") {
            calculate();
        }
        else if (value !== undefined) {
            addValue(value);
        }
    });
});

document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {
        addValue(event.key);
    }
    else if ("+-*/.%".includes(event.key)) {
        addValue(event.key);
    }
    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }
    else if (event.key === "Backspace") {
        deleteLast();
    }
    else if (event.key === "Escape") {
        clearAll();
    }
});
