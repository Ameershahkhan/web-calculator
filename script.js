// arithmetic functions

function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    if(num2 === 0){
        alert("you sneaky little MF.");
    }
    return num1 / num2;
}

// operands

let operandOne = "";
let operator = "";
let operandTwo = "";


// perform calculations based on the operator

function operate(num1, sign, num2){
    let result;
    if (sign === "+"){
        result = add(num1, num2);
    }else if(sign === "-"){
        result = subtract(num1,num2);
    }else if(sign === "*"){
        result = multiply(num1, num2);
    }else if(sign === "/"){
        result = divide(num1, num2);
    }
    return result;
}


const buttons = document.querySelectorAll(".button");
const resetBtn = document.querySelector(".reset-btn");
const backSpace = document.querySelector(".del-btn");
const outputText = document.querySelector(".output-text");
const decimalBtn = document.querySelector(".decimal");
// reset button
resetBtn.addEventListener("click", () => {
    outputText.innerText = "";
    operandOne = "";
    operandTwo = "";
    operator = "";
    decimalBtn.disabled = false;
});


function backspace(){
    let text = outputText.innerText;
    outputText.innerText = text.slice(0, text.length -1);
}
// backSpace button
backSpace.addEventListener("click", () => {
    backspace();
})

// for keyboard support
document.addEventListener("keydown", (e) => {
    let key = e.key;
    if (key === "Backspace"){
        backspace();
    }
});

buttons.forEach( button => {
    button.addEventListener("click", () => {
        let clicked = button.innerText;
        outputText.innerText += clicked;
        operandOne += clicked;
        console.log(operandOne);
        

        const operators = ["+", "-", "*", "/"];
        const isOperator = operators.includes(clicked);
        if(isOperator){


            operandOne = operandOne.slice(0, operandOne.length - 1);
            outputText.innerText = "";
            operandTwo = operandOne;
            operator = clicked;
            operandOne = "";
            
            console.log(operandOne);
            console.log(operator);
            console.log(operandTwo);
            
        }

        if(clicked === "="){
            displayVal = outputText.innerText;
            outputText.innerText = "";
            operandOne = displayVal.slice(0, displayVal.length - 1);
            console.log("Operand 1: ",operandOne);
            console.log("operator: ", operator);
            console.log("Operand 2: ", operandTwo);

            if(operandOne, operator, operandTwo){
                const result = operate(Number(operandTwo), operator, Number(operandOne));
                outputText.innerText = result;
                operandOne = result;
            }
            
        }
    });
});

decimalBtn.addEventListener("click", () => {
    outputText.innerText += decimalBtn.innerText;
    decimalBtn.disabled = true;
});