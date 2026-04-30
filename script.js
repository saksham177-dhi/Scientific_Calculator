const previousOperandTextElement = document.getElementById('previous');
const currentOperandTextElement = document.getElementById('current');

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const fnButtons = document.querySelectorAll('.fn');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('delete');

let currentOperand = '0';
let previousOperand = '';

function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    previousOperandTextElement.innerText = previousOperand;
}

function clear() {
    currentOperand = '0';
    previousOperand = '';
}

function deleteNumber() {
    if (currentOperand === '0' || currentOperand === 'Error') return;
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.toString().slice(0, -1);
    }
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
}

function chooseOperation(operation) {
    if (currentOperand === 'Error') currentOperand = '0';
    
    if (['sin', 'cos', 'tan', 'log', 'sqrt'].includes(operation)) {
        currentOperand = `${operation}(${currentOperand})`;
        return;
    }
    
    if (operation === 'x^y') operation = '^';
    
    if (currentOperand === '0' && (operation === '(' || operation === ')' || operation === '-')) {
         currentOperand = operation;
    } else {
         currentOperand = currentOperand.toString() + operation.toString();
    }
}

function calculate() {
    let expression = currentOperand;
    
    expression = expression.replace(/sin\(/g, 'Math.sin(');
    expression = expression.replace(/cos\(/g, 'Math.cos(');
    expression = expression.replace(/tan\(/g, 'Math.tan(');
    expression = expression.replace(/log\(/g, 'Math.log10(');
    expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');

    if (expression.includes('^')) {
        const parts = expression.split('^');
        if(parts.length === 2) {
            expression = `Math.pow(${parts[0]}, ${parts[1]})`;
        }
    }

    try {
        const result = new Function('return ' + expression)();

        if (!isFinite(result) || isNaN(result)) {
            throw new Error('Invalid Math');
        }

        currentOperand = Math.round(result * 100000000) / 100000000;
        currentOperand = currentOperand.toString();
        
    } catch (error) {
        currentOperand = 'Error';
    }
}

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        let val = button.getAttribute('data-number') || button.getAttribute('data-action');
        appendNumber(val);
        updateDisplay();
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.getAttribute('data-action'));
        updateDisplay();
    });
});

fnButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.getAttribute('data-action'));
        updateDisplay();
    });
});

clearButton.addEventListener('click', () => {
    clear();
    updateDisplay();
});

deleteButton.addEventListener('click', () => {
    deleteNumber();
    updateDisplay();
});

equalsButton.addEventListener('click', () => {
    previousOperand = currentOperand + ' =';
    calculate();
    updateDisplay();
});

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        appendNumber(e.key);
        updateDisplay();
    }
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '(' || e.key === ')') {
        chooseOperation(e.key);
        updateDisplay();
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault(); // Prevent default enter behavior
        previousOperand = currentOperand + ' =';
        calculate();
        updateDisplay();
    }
    if (e.key === 'Backspace') {
        deleteNumber();
        updateDisplay();
    }
    if (e.key === 'Escape') {
        clear();
        updateDisplay();
    }
});

clear();
updateDisplay();
