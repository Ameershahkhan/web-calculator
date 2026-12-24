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
    return num1 / num2;
}

// operands

let operandOne;
let operator = "";
let operandTwo;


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
let decimalBtnClicked = false;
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

document.addEventListener("keydown", (e) => {
    let key = e.key;
    if (key === "Backspace"){
        backspace();
    }
});

buttons.forEach( button => {
    button.addEventListener("click", () => {
        let clicked = button.innerText;

        
        
        const operators = ["+", "-", "x", "/"];
        if(operators.includes(clicked)){
            operandOne = outputText.innerText;
            outputText.innerText = "";
            operator = clicked ===  "x" ? "*" : clicked;
            decimalBtn.disabled = false;

        }else if(clicked === "="){
            operandTwo = outputText.innerText;
            outputText.innerText = "";
            const result = operate(Number(operandOne), operator, Number(operandTwo));
            outputText.innerText = result;
            decimalBtn.disabled = false;
        }else{
            outputText.innerText += clicked;
        }

    });
});

decimalBtn.addEventListener("click", () => {
    outputText.innerText += decimalBtn.innerText;
    decimalBtn.disabled = true;
})