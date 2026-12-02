"use strict";

const expressionDisplay = document.querySelector("#expression");
const resultDisplay = document.querySelector("#result");
const clearButton = document.querySelector(".key-clear");
const historyList = document.querySelector("#history-list");
const historyCount = document.querySelector("#history-count");
const emptyHistory = document.querySelector("#empty-history");
const calculatorView = document.querySelector("#calculator-view");
const historyView = document.querySelector("#history-view");
const calculatorTab = document.querySelector("#calculator-tab");
const historyTab = document.querySelector("#history-tab");
const settingsPanel = document.querySelector("#settings-panel");
const settingsTrigger = document.querySelector("#settings-trigger");
const settingsLink = document.querySelector("#settings-link");
const panelBackdrop = document.querySelector("#panel-backdrop");
const themeToggle = document.querySelector("#theme-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const toast = document.querySelector("#toast");

const calculationHistory = [];
let expression = "";
let isResultShown = false;
let lastCalculationFailed = false;
let settingsReturnFocus = settingsTrigger;
let audioContext;
let toastTimeout;

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    throw new Error("The result is outside the supported range.");
  }

  const rounded = Number(value.toPrecision(12));
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

function evaluateExpression(source) {
  const input = source.replace(/\s+/g, "");
  let position = 0;

  function parseExpression() {
    let value = parseTerm();

    while (input[position] === "+" || input[position] === "-") {
      const operator = input[position];
      position += 1;
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }

    return value;
  }

  function parseTerm() {
    let value = parseUnary();

    while (input[position] === "*" || input[position] === "/") {
      const operator = input[position];
      position += 1;
      const right = parseUnary();

      if (operator === "/" && right === 0) {
        throw new Error("Cannot divide by zero");
      }

      value = operator === "*" ? value * right : value / right;
    }

    return value;
  }

  function parseUnary() {
    if (input[position] === "+" || input[position] === "-") {
      const operator = input[position];
      position += 1;
      const value = parseUnary();
      return operator === "-" ? -value : value;
    }

    return parseNumber();
  }

  function parseNumber() {
    const remaining = input.slice(position);
    const numberMatch = remaining.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);

    if (!numberMatch) {
      throw new Error("Invalid expression");
    }

    position += numberMatch[0].length;
    let value = Number(numberMatch[0]);

    while (input[position] === "%") {
      value /= 100;
      position += 1;
    }

    return value;
  }

  if (!input) {
    throw new Error("Enter a calculation first.");
  }

  const result = parseExpression();
  if (position !== input.length) {
    throw new Error("Invalid expression");
  }

  return result;
}

function displayResult(value, animate) {
  resultDisplay.textContent = value;
  resultDisplay.classList.toggle("is-error", value === "Cannot divide by zero" || value === "Invalid expression");
  if (animate) {
    resultDisplay.classList.remove("is-updated");
    void resultDisplay.offsetWidth;
    resultDisplay.classList.add("is-updated");
  }
}

function render() {
  expressionDisplay.textContent = expression ? expression.replaceAll("*", "×").replaceAll("/", "÷") : "";
  clearButton.textContent = expression ? "C" : "CE";
  clearButton.setAttribute("aria-label", expression ? "Clear current calculation" : "Clear calculation history");
}

function playTone() {
  if (!soundToggle.checked) {
    return;
  }

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    return;
  }

  audioContext = audioContext || new AudioContextConstructor();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 540;
  gain.gain.setValueAtTime(0.035, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.055);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.055);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2500);
}

function addHistoryItem(source, value) {
  calculationHistory.unshift({ expression: source, result: value });
  calculationHistory.length = Math.min(calculationHistory.length, 20);
  renderHistory();
}

function renderHistory() {
  historyList.replaceChildren();
  calculationHistory.forEach((item, index) => {
    const entry = document.createElement("li");
    const button = document.createElement("button");
    const source = document.createElement("span");
    const value = document.createElement("span");

    button.className = "history-entry";
    button.type = "button";
    button.dataset.historyIndex = String(index);
    source.className = "history-entry-expression";
    source.textContent = `${item.expression.replaceAll("*", "×").replaceAll("/", "÷")} =`;
    value.className = "history-entry-result";
    value.textContent = item.result;
    button.append(source, value);
    entry.append(button);
    historyList.append(entry);
  });

  historyCount.textContent = String(calculationHistory.length);
  emptyHistory.hidden = calculationHistory.length > 0;
}

function switchView(view) {
  const showHistory = view === "history";
  calculatorView.hidden = showHistory;
  historyView.hidden = !showHistory;
  calculatorTab.classList.toggle("is-selected", !showHistory);
  historyTab.classList.toggle("is-selected", showHistory);
  calculatorTab.setAttribute("aria-selected", String(!showHistory));
  historyTab.setAttribute("aria-selected", String(showHistory));
}

function updateExpression(nextExpression) {
  expression = nextExpression;
  render();
}

function inputDigit(digit) {
  if (isResultShown || lastCalculationFailed) {
    expression = "";
    isResultShown = false;
    lastCalculationFailed = false;
    displayResult("0", false);
  }

  updateExpression(`${expression}${digit}`);
}

function inputDecimal() {
  if (isResultShown || lastCalculationFailed) {
    expression = "";
    isResultShown = false;
    lastCalculationFailed = false;
    displayResult("0", false);
  }

  if (expression.endsWith("%")) {
    expression += "*0.";
  } else {
    const currentNumber = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)$/);
    if (currentNumber && currentNumber[0].includes(".")) {
      return;
    }
    expression += currentNumber ? "." : "0.";
  }

  render();
}

function inputOperator(operator) {
  if (lastCalculationFailed) {
    expression = "";
    lastCalculationFailed = false;
    displayResult("0", false);
  }

  if (isResultShown) {
    expression = resultDisplay.textContent;
    isResultShown = false;
  }

  if (!expression) {
    if (operator === "-") {
      updateExpression("-");
    }
    return;
  }

  if (/[+\-*/]$/.test(expression)) {
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }

  render();
}

function inputPercent() {
  if (isResultShown || lastCalculationFailed) {
    if (lastCalculationFailed) {
      expression = "";
      displayResult("0", false);
      lastCalculationFailed = false;
    }
    expression = resultDisplay.textContent;
    isResultShown = false;
  }

  if (/(?:\d+(?:\.\d*)?|\.\d+)$/.test(expression)) {
    expression += "%";
    render();
  }
}

function toggleSign() {
  if (isResultShown || lastCalculationFailed) {
    if (lastCalculationFailed) {
      expression = "";
      displayResult("0", false);
      lastCalculationFailed = false;
    }
    expression = resultDisplay.textContent;
    isResultShown = false;
  }

  if (!expression) {
    expression = "-";
  } else {
    const numberMatch = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)%?$/);
    if (numberMatch) {
      const numberStart = expression.length - numberMatch[0].length;
      const signPosition = numberStart - 1;
      const previousPosition = signPosition - 1;

      if (expression[signPosition] === "-" && (previousPosition < 0 || /[+\-*/]/.test(expression[previousPosition]))) {
        expression = expression.slice(0, signPosition) + expression.slice(numberStart);
      } else {
        expression = expression.slice(0, numberStart) + "-" + expression.slice(numberStart);
      }
    } else if (expression.endsWith("-") && expression.length > 1 && /[+\-*/]/.test(expression[expression.length - 2])) {
      expression = expression.slice(0, -1);
    } else if (/[+\-*/]$/.test(expression)) {
      expression += "-";
    } else {
      expression = `-${expression}`;
    }
  }

  render();
}

function calculate() {
  if (!expression || /[+\-*/.]$/.test(expression)) {
    showToast("Complete the expression before calculating.");
    return;
  }

  const source = expression;
  try {
    const value = formatNumber(evaluateExpression(source));
    displayResult(value, true);
    isResultShown = true;
    lastCalculationFailed = false;
    addHistoryItem(source, value);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid expression";
    displayResult(message, true);
    showToast(message);
    isResultShown = false;
    lastCalculationFailed = true;
  }
}

function clearCurrentCalculation() {
  expression = "";
  isResultShown = false;
  lastCalculationFailed = false;
  displayResult("0", true);
  render();
}

function clearHistoryWithConfirmation() {
  const confirmed = window.confirm("Clear all calculation history? This cannot be undone.");
  if (!confirmed) {
    return;
  }

  calculationHistory.length = 0;
  renderHistory();
  showToast("Calculation history cleared.");
}

function handleClear() {
  if (expression) {
    clearCurrentCalculation();
    return;
  }

  clearHistoryWithConfirmation();
}

function restoreHistory(index) {
  const item = calculationHistory[index];
  if (!item) {
    return;
  }

  expression = item.expression;
  isResultShown = true;
  lastCalculationFailed = false;
  displayResult(item.result, true);
  render();
  switchView("calculator");
}

function setSettingsOpen(isOpen) {
  settingsPanel.classList.toggle("is-open", isOpen);
  panelBackdrop.classList.toggle("is-visible", isOpen);
  settingsPanel.setAttribute("aria-hidden", String(!isOpen));
  settingsTrigger.setAttribute("aria-expanded", String(isOpen));
  settingsLink.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    settingsReturnFocus = document.activeElement;
    document.querySelector("#close-settings").focus();
  } else {
    settingsReturnFocus.focus();
  }
}

document.querySelector(".keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  playTone();
  const { action, value } = button.dataset;
  if (action === "digit") inputDigit(value);
  if (action === "decimal") inputDecimal();
  if (action === "operator") inputOperator(value);
  if (action === "percent") inputPercent();
  if (action === "sign") toggleSign();
  if (action === "equals") calculate();
  if (action === "clear") handleClear();
});

document.querySelectorAll(".view-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

historyList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-history-index]");
  if (button) {
    restoreHistory(Number(button.dataset.historyIndex));
  }
});

document.querySelector("#clear-history").addEventListener("click", clearHistoryWithConfirmation);
settingsTrigger.addEventListener("click", () => setSettingsOpen(true));
settingsLink.addEventListener("click", () => setSettingsOpen(true));
document.querySelector("#close-settings").addEventListener("click", () => setSettingsOpen(false));
panelBackdrop.addEventListener("click", () => setSettingsOpen(false));
themeToggle.addEventListener("change", () => {
  document.documentElement.dataset.theme = themeToggle.checked ? "light" : "dark";
});
soundToggle.addEventListener("change", () => {
  if (soundToggle.checked && !window.AudioContext && !window.webkitAudioContext) {
    soundToggle.checked = false;
    document.querySelector("#sound-description").textContent = "Sound is not supported in this browser";
    return;
  }
  document.querySelector("#sound-description").textContent = soundToggle.checked ? "A quiet tone with each key" : "Sound effects are off";
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }

  const key = event.key;
  if (/^\d$/.test(key) || ["+", "-", "*", "/", ".", "%", "Enter", "=", "Backspace"].includes(key)) {
    playTone();
  }

  if (/^\d$/.test(key)) {
    event.preventDefault();
    inputDigit(key);
    return;
  }

  if (["+", "-", "*", "/"].includes(key)) {
    event.preventDefault();
    inputOperator(key);
    return;
  }

  if (key === ".") {
    event.preventDefault();
    inputDecimal();
    return;
  }

  if (key === "%") {
    event.preventDefault();
    inputPercent();
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === "Backspace") {
    event.preventDefault();
    if (expression) {
      expression = expression.slice(0, -1);
      isResultShown = false;
      lastCalculationFailed = false;
      render();
    }
    return;
  }

  if (key === "Escape") {
    event.preventDefault();
    clearCurrentCalculation();
    if (settingsPanel.classList.contains("is-open")) {
      setSettingsOpen(false);
    }
  }
});

render();
renderHistory();
