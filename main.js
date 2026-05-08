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

const showNumber = () => {
    mainDisplay.textContent = displayNum;
};

const clear = () => {
    num1 = null;
    num2 = null;
    displayNum = "0";
    operation = "";
    showNumber();
};

const deleteChar = () => {
    displayNum.length === 1
        ? (displayNum = "0")
        : (displayNum = displayNum.slice(0, -1));
    showNumber();
};

const getChar = (digit) => {
    if (displayNum === "0") {
        digit.textContent === "."
            ? (displayNum = `0${digit.textContent}`)
            : (displayNum = digit.textContent);
    } else {
        displayNum += digit.textContent;
    }
    showNumber();
};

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

showNumber();
