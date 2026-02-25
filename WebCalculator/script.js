let currentInput = '0';
let previousInput = '';
let operator = null;
let justCalculated = false;

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay(){
    resultEl.textContent = currentInput;
}

function updateExpression(text){
    expressionEl.textContent = text;
}

function appendNumber(num){
    if(justCalculated){
        currentInput = num;
        justCalculated = false;
    }else if(currentInput === '0'){
        currentInput = num;
    }else{
        currentInput += num;
    }
    updateDisplay();
}

function appendDot(){
    if(justCalculated){
        currentInput = '0';
        justCalculated = false;
    }
    if(!currentInput.includes('.')){
        currentInput += '.';
    }
    updateDisplay();
}

function setOperator(op){
    if(operator && !justCalculated){
        calculate(true);
    }
    previousInput = currentInput;
    operator = op;
    justCalculated = false;

    const symbols = {'+':'+','-':'-','*':'*','/':'/'};
    updateExpression(previousInput+' '+symbols[op]);
    currentInput = '0';
}
function calculate(chaining = false){
    if(!operator || previousInput === '') return;
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let answer;

    switch(operator){
        case '+': answer = a + b; break;
        case '-': answer = a - b; break;
        case '*': answer = a * b; break;
        case '/':
            if(b === 0){
                currentInput = 'Error';
                updateDisplay();
                clearAll();
                return;
            }
            answer = a/b;
    }
    answer = parseFloat(answer.toFixed(10));

    if(!chaining){
        const symbols = {'+':'+','-':'-','*':'*','/':'/'};
        updateExpression(
            previousInput + ' ' + symbols[operator] + ' '+currentInput+' = '
        );
    }
    currentInput = String(answer);
    previousInput = '';
    operator = null;
    justCalculated = true;
    updateDisplay();
}

function clearAll(){
    currentInput = '0';
    previousInput = '';
    operator = null;
    justCalculated = false;
    updateDisplay();
    updateExpression('');
}
function toggleSign(){
    currentInput = String(parseFloat(currentInput) * -1);
    updateDisplay();
}
function percentage(){
    currentInput = String(parseFloat(currentInput) / 100);
    updateDisplay();
}

document.addEventListener('keydown',(event) => {
    const key = event.key;
    if(key >= '0' && key <= '9') appendNumber(key);
    else if (key === '.') appendDot();
    else if (key === '-') setOperator('-');
    else if (key === '+') setOperator('+');
    else if (key === '*') setOperator('*');
    else if (key == '/'){
        event.preventDefault();
        setOperator('/');
    }
    else if(key === 'Enter' || key === '=') calculate();
    else if(key === 'Escape') clearAll();
    else if(key === '%')    percentage(); 
});