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
// reset button
resetBtn.addEventListener("click", () => {
    outputText.innerText = "";
    operandOne = 0;
    operandTwo = "";
    operator = 0;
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

        const operators = ["+", "-", "x", "/"];
        if(operators.includes(clicked)){
            if(operandOne){
                operandTwo = outputText.innerText;
                operandOne = operate(Number(operandOne), operator, Number(operandTwo));
            }else{
                operandOne = outputText.innerText;
            }
            
            outputText.innerText = "";
            operator = clicked ===  "x" ? "*" : clicked;
            decimalBtn.disabled = false;

        }else if(clicked === "="){
            operandTwo = outputText.innerText;
            outputText.innerText = "";
            const result = operate(Number(operandOne), operator, Number(operandTwo));
            operandOne = result;
            outputText.innerText = operandOne;
            decimalBtn.disabled = false;
            resultCalculated = true;
        }else{
            outputText.innerText += clicked;
        }

    });
});

decimalBtn.addEventListener("click", () => {
    outputText.innerText += decimalBtn.innerText;
    decimalBtn.disabled = true;
});