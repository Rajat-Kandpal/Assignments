const display = document.getElementById('calc-display');
const prevOp = document.getElementById('previous-op');
let currentInput = '0';
let storedValue = null;
let currentOperator = null;
let resetDisplayOnNextInput = false;

document.querySelectorAll('.num-btn').forEach(button => {
  button.addEventListener('click', () => {
    const val = button.innerText;
    if (currentInput === '0' || resetDisplayOnNextInput) {
      currentInput = val === '.' ? '0.' : val;
      resetDisplayOnNextInput = false;
    } else {
      if (val === '.' && currentInput.includes('.')) return;
      currentInput += val;
    }
    display.value = currentInput;
  });
});

document.querySelectorAll('.action-btn').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;

    if (action === 'clear') {
      currentInput = '0';
      storedValue = null;
      currentOperator = null;
      prevOp.innerText = '';
      display.value = '0';
    } else if (action === 'delete') {
      currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
      display.value = currentInput;
    } else if (['+', '-', '*', '/', '%'].includes(action)) {
      storedValue = parseFloat(currentInput);
      currentOperator = action;
      prevOp.innerText = `${storedValue} ${button.innerText}`;
      resetDisplayOnNextInput = true;
    } else if (action === 'equals') {
      if (currentOperator && storedValue !== null) {
        const secondOperand = parseFloat(currentInput);
        let result = 0;
        switch (currentOperator) {
          case '+': result = storedValue + secondOperand; break;
          case '-': result = storedValue - secondOperand; break;
          case '*': result = storedValue * secondOperand; break;
          case '/': result = secondOperand !== 0 ? storedValue / secondOperand : 'Error'; break;
          case '%': result = (storedValue * secondOperand) / 100; break;
        }
        prevOp.innerText = `${storedValue} ${currentOperator} ${secondOperand} =`;
        currentInput = String(result);
        display.value = currentInput;
        storedValue = null;
        currentOperator = null;
        resetDisplayOnNextInput = true;
      }
    }
  });
});