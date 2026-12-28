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
let resultCalculated = false;


// reset button
resetBtn.addEventListener("click", () => {
    outputText.innerText = "";
    operandOne = "";
    operandTwo = "";
    operator = "";
    decimalBtn.disabled = false;
});


function backspace(){
    operandOne = operandOne.slice(0, operandOne.length - 1);
    outputText.innerText = operandOne;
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

        // Hover effect
        ONE_FIFTY_MILI_SECOND = 250;
        button.style.border = "2px solid black";
        setTimeout(() => {
            button.style.border = "none"
        }, ONE_FIFTY_MILI_SECOND_SECOND);
        
        let clicked = button.innerText;

        const operators = ["+", "-", "*", "/"];
        if(operators.includes(clicked)){
            if(operandTwo !== "" && operator && operandOne !== ""){
                let result = operate(Number(operandTwo), operator, Number(operandOne));
                // save the result in operandOne so it show on the screen
                operandOne  = result;
                // empty the operandTwo
                operandTwo = "";
            }
            // this allows the operator change mid calculation
            if(operandOne){
                operandTwo = operandOne;
                operandOne = "";
            }
            operator = clicked;
            decimalBtn.disabled = false;
            
        }else if(clicked === "="){
            if(operandOne && operator && operandTwo){
                outputText.innerText = "";
                const result = operate(Number(operandTwo), operator, Number(operandOne));
                operandOne = result;
                operandTwo = "";
                outputText.innerText = operandOne;
                decimalBtn.disabled = false;
                resultCalculated = true;
            }
        }else{
            if(resultCalculated && operandOne){
                operandOne = "";
                operandTwo = "";
                operator = "";
                decimalBtn.disabled = false;
            }

            operandOne += clicked;
            outputText.innerText = operandOne;
            resultCalculated = false;
            
        }

    });
});

decimalBtn.addEventListener("click", () => {
    operandOne += decimalBtn.innerText;
    outputText.innerText = operandOne;
    decimalBtn.disabled = true;
});