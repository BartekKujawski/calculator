const mainDisplay = document.querySelector(".main-display");
const secondaryDisplay = document.querySelector(".secondary-display");
const operatorBtns = document.querySelectorAll(".operator");
const digitBtns = document.querySelectorAll(".digit");
const decimalBtn = document.querySelector(".decimal");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const calculateBtn = document.querySelector(".equal");
let firstNumber = null;
let operator = null;
let displayValue = "0";
let waitingForSecond = false;
let justCalculated = false;

const getOperatorSymbol = (op) => {
    if (op === "add") return "+";
    if (op === "subtract") return "-";
    if (op === "multiply") return "×";
    if (op === "divide") return "÷";
    return "";
};

const formatNumber = (numStr) => {
    if (numStr.length > 10) {
        return parseFloat(numStr).toPrecision(6);
    }
    return numStr;
};

const updateDisplays = () => {
    mainDisplay.textContent = formatNumber(displayValue);

    if (firstNumber !== null && operator !== null && !waitingForSecond) {
        secondaryDisplay.textContent = `${firstNumber} ${getOperatorSymbol(operator)} ${displayValue} =`;
    } else if (firstNumber !== null && operator !== null) {
        secondaryDisplay.textContent = `${firstNumber} ${getOperatorSymbol(operator)}`;
    } else {
        secondaryDisplay.textContent = "";
    }
};

const clearAll = () => {
    firstNumber = null;
    operator = null;
    displayValue = "0";
    waitingForSecond = false;
    justCalculated = false;
    updateDisplays();
};

const deleteChar = () => {
    if (waitingForSecond || displayValue === "Undefined") return;
    displayValue = displayValue.length === 1 ? "0" : displayValue.slice(0, -1);
    updateDisplays();
};

const inputDigit = (digit) => {
    if (justCalculated) {
        clearAll();
    }
    if (waitingForSecond) {
        displayValue = digit === "." ? `0${digit}` : digit;
        waitingForSecond = false;
        updateDisplays();
        return;
    }
    if (displayValue === "0" || displayValue === "Undefined") {
        displayValue = digit === "." ? `0${digit}` : digit;
    } else {
        displayValue +=
            !displayValue.includes(".") && digit === "." ? "." : digit;
    }
    updateDisplays();
};

const compute = (a, b, op) => {
    if (op === "add") return a + b;
    if (op === "subtract") return a - b;
    if (op === "multiply") return a * b;
    if (op === "divide") {
        if (b === 0) return null;
        return a / b;
    }
};

const chooseOperator = (newOperator) => {
    if (displayValue === "Undefined") return;

    if (firstNumber !== null && operator !== null && !waitingForSecond) {
        const secondNumber = parseFloat(displayValue);
        const result = compute(firstNumber, secondNumber, operator);

        if (result === null) {
            displayValue = "Undefined";
            firstNumber = null;
            operator = null;
            updateDisplays();
            return;
        }

        displayValue = result.toString();
        firstNumber = result;
    } else {
        firstNumber = parseFloat(displayValue);
    }

    operator = newOperator;
    waitingForSecond = true;
    justCalculated = false;
    updateDisplays();
};

const calculate = () => {
    if (firstNumber === null || operator === null || waitingForSecond) return;
    if (displayValue === "Undefined") return;

    const secondNumber = parseFloat(displayValue);
    const result = compute(firstNumber, secondNumber, operator);

    if (result === null) {
        displayValue = "Undefined";
        secondaryDisplay.textContent = "";
        firstNumber = null;
        operator = null;
        mainDisplay.textContent = displayValue;
        return;
    }

    secondaryDisplay.textContent = `${firstNumber} ${getOperatorSymbol(operator)} ${secondNumber} =`;
    displayValue = result.toString();
    firstNumber = result;
    operator = null;
    justCalculated = true;
    mainDisplay.textContent = formatNumber(displayValue);
};

operatorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        chooseOperator(btn.getAttribute("data-action"));
    });
});

digitBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        inputDigit(btn.textContent);
    });
});

decimalBtn.addEventListener("click", () => {
    inputDigit(".");
});

clearBtn.addEventListener("click", clearAll);
deleteBtn.addEventListener("click", deleteChar);
calculateBtn.addEventListener("click", calculate);

const keyToOperator = {
    "+": "add",
    "-": "subtract",
    "*": "multiply",
    "/": "divide",
};

document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") {
        inputDigit(e.key);
    } else if (e.key in keyToOperator) {
        e.preventDefault();
        chooseOperator(keyToOperator[e.key]);
    } else if (e.key === ".") {
        inputDigit(".");
    } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        calculate();
    } else if (e.key === "Backspace") {
        deleteChar();
    } else if (e.key === "Escape") {
        clearAll();
    }
});

updateDisplays();
