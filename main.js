const mainDisplay = document.querySelector(".main-display");
const secondaryDisplay = document.querySelector(".secondary-display");
const operatorBtns = document.querySelectorAll(".operator");
const digitBtns = document.querySelectorAll(".digit");
const decimalBtn = document.querySelector(".decimal");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const calculateBtn = document.querySelector(".equal");
let num1 = null;
let num2 = null;
let displayNum = "0";
let operation = "";
let isResult = false;
let op = "";

const format = () => {
    if (displayNum.length > 10) {
        return parseFloat(displayNum).toPrecision(6);
    }
    return displayNum;
};

const showNumber = () => {
    displayNum = format();
    mainDisplay.textContent = displayNum;
};

const showSecondary = () => {
    if (num1 === null && operation === "" && num2 === null) {
        secondaryDisplay.textContent = "";
    } else if (num1 !== null && operation !== "" && num2 !== null) {
        secondaryDisplay.textContent = `${num1} ${op} ${num2} =`;
    } else if (num1 !== null && operation !== "") {
        secondaryDisplay.textContent = `${num1} ${op}`;
    }
};

const clear = () => {
    num1 = null;
    num2 = null;
    displayNum = "0";
    operation = "";
    isResult = false;
    showNumber();
};

const deleteChar = () => {
    displayNum.length === 1
        ? (displayNum = "0")
        : (displayNum = displayNum.slice(0, -1));
    showNumber();
};

const getChar = (char) => {
    if (isResult) {
        clear();
    }
    if (displayNum === "0" || displayNum === "Undefined") {
        char.textContent === "."
            ? (displayNum = `0${char.textContent}`)
            : (displayNum = char.textContent);
    } else {
        displayNum += char.textContent;
    }
    showNumber();
};

const compute = (num1, num2, operation) => {
    switch (operation) {
        case "add":
            op = "+";
            return num1 + num2;
        case "subtract":
            op = "-";
            return num1 - num2;
        case "multiply":
            op = "×";
            return num1 * num2;
        case "divide":
            op = "÷";
            return num1 / num2;
    }
};

const calculate = () => {
    if (num1 === null && num2 === null && operation === "") {
        return;
    } else if (num1 !== null && operation !== "" && num2 !== null) {
        if (displayNum === "Undefined") {
            clear();
            return;
        }
        num1 = num2;
        num2 = parseFloat(displayNum);
        displayNum = compute(num1, num2, operation).toString();
        showNumber();
        showSecondary();
    } else {
        num2 = parseFloat(displayNum);
        if (operation === "divide" && num2 === 0) {
            displayNum = "Undefined";
            mainDisplay.textContent = displayNum;
            return;
        }
        isResult = true;
        num2 = parseFloat(displayNum);
        displayNum = compute(num1, num2, operation).toString();
        showNumber();
        showSecondary();
        num1 = parseFloat(displayNum);
        num2 = null;
        operation = "";
    }
};

const operate = (operator) => {
    if (
        num1 === null &&
        num2 === null &&
        operation === "" &&
        (displayNum === "Undefined" || displayNum === "0")
    ) {
        if (operator.getAttribute("data-action") === "subtract") {
            if (isResult) {
                clear();
            }

            displayNum = "-";
            showNumber();
        } else {
            num1 = parseFloat(displayNum);
            operation = operator.getAttribute("data-action");
        }
    }
    if (displayNum === "Undefined" || displayNum === "0") {
        num1 = parseFloat(displayNum);
        operation = operator.getAttribute("data-action");
    } else if (
        (num1 !== null &&
            operation !== "" &&
            (displayNum === "0" || displayNum === "0.")) ||
        (num1 !== null && num2 === null && operation === "")
    ) {
        operation = operator.getAttribute("data-action");
    } else if (num1 !== null && operation !== "" && displayNum !== "0") {
        num2 = parseFloat(displayNum);
        displayNum = compute(num1, num2, operation).toString();
        showNumber();
        showSecondary();
        num1 = parseFloat(displayNum);
        num2 = null;
        operation = operator.getAttribute("data-action");
    }
};

operatorBtns.forEach((operator) => {
    operator.addEventListener("click", () => {
        isResult = false;
        operate(operator);
        if (num1 === null) {
            num1 = parseFloat(displayNum);
            operation = operator.getAttribute("data-action");
            displayNum = "0";
        } else {
            num2 = parseFloat(displayNum);
            displayNum = "0";
        }
    });
});

digitBtns.forEach((digit) => {
    digit.addEventListener("click", () => {
        getChar(digit);
    });
});

clearBtn.addEventListener("click", clear);
deleteBtn.addEventListener("click", deleteChar);
decimalBtn.addEventListener("click", () => {
    if (!displayNum.includes(".")) {
        getChar(decimalBtn);
    }
});

calculateBtn.addEventListener("click", calculate);

// document.addEventListener("keydown", (e) => {
//     switch (e.key) {
//         case "0":
//         case "1":
//         case "2":
//         case "3":
//         case "4":
//         case "5":
//         case "6":
//         case "7":
//         case "8":
//         case "9":
//             appendNumber(e.key); // poprawić
//             break;
//         case "+":
//         case "-":
//         case "*":
//             setOperator(e.key); // poprawić
//             break;
//         case "/":
//             e.preventDefault();
//             setOperator("/"); // poprawić
//             break;
//         case ".":
//             getChar(decimalBtn);
//             break;
//         case "Enter":
//         case "=":
//             calculate();
//             break;
//         case "Backspace":
//             deleteChar();
//             break;
//         case "Escape":
//             clear();
//             break;
//     }
// });

showNumber();
