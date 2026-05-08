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

const getDigit = (digit) => {
    displayNum === "0"
        ? (displayNum = digit.textContent)
        : (displayNum += digit.textContent);
    showNumber();
};

digitBtns.forEach((digit) => {
    digit.addEventListener("click", () => {
        getDigit(digit);
    });
});

clearBtn.addEventListener("click", clear);

showNumber();
