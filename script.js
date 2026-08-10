const expressionEl = document.getElementById("expression");
const outputEl = document.getElementById("output");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetCurrent = false;

function updateDisplay() {
  outputEl.textContent = currentValue;
  expressionEl.textContent = previousValue !== null && operator
    ? `${previousValue} ${operator}`
    : "";
}

function inputNumber(digit) {
  if (currentValue === "0" || shouldResetCurrent) {
    currentValue = digit;
    shouldResetCurrent = false;
  } else {
    currentValue += digit;
  }
}

function inputDecimal() {
  if (shouldResetCurrent) {
    currentValue = "0";
    shouldResetCurrent = false;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

function chooseOperator(nextOperator) {
  if (operator !== null && !shouldResetCurrent) {
    calculate();
  }
  previousValue = currentValue;
  operator = nextOperator;
  shouldResetCurrent = true;
}

function calculate() {
  if (operator === null || previousValue === null) return;

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result;

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      result = current === 0 ? "Error" : prev / current;
      break;
    default:
      return;
  }

  currentValue = typeof result === "number" ? trimResult(result) : result;
  operator = null;
  previousValue = null;
  shouldResetCurrent = true;
}

function trimResult(num) {
  return parseFloat(num.toFixed(10)).toString();
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  shouldResetCurrent = false;
}

function deleteLast() {
  if (shouldResetCurrent) return;
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
}

function toggleField() {
  currentValue = trimResult(parseFloat(currentValue) / 100);
}

document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => {
    inputNumber(button.dataset.number);
    updateDisplay();
  });
});

document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperator(button.dataset.operator);
    updateDisplay();
  });
});

document.getElementById("decimal").addEventListener("click", () => {
  inputDecimal();
  updateDisplay();
});

document.getElementById("equals").addEventListener("click", () => {
  calculate();
  updateDisplay();
});

document.getElementById("clear").addEventListener("click", () => {
  clearAll();
  updateDisplay();
});

document.getElementById("delete").addEventListener("click", () => {
  deleteLast();
  updateDisplay();
});

document.getElementById("percent").addEventListener("click", () => {
  toggleField();
  updateDisplay();
});

document.addEventListener("keydown", (event) => {
  const { key } = event;
  if (/^[0-9]$/.test(key)) {
    inputNumber(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return;
  }
  updateDisplay();
});

updateDisplay();
