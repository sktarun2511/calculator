# Ex 06 JavaScript Calculator
## Date: 03 December 2026

## Reg no: 26015012

## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM

Complete source code:

**Path: `index.html`**

```html
<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#252525">
    <meta name="description" content="A refined, responsive calculator for everyday arithmetic.">
    <title>MY CALCULATOR</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="#home" aria-label="MY CALCULATOR home">
        <span class="brand-mark" aria-hidden="true">M</span>
        <span>MY CALCULATOR</span>
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        <a class="nav-link is-active" href="#home">Home</a>
        <a class="nav-link" href="#features">Features</a>
        <button class="nav-link nav-settings-link" id="settings-link" type="button" aria-controls="settings-panel" aria-expanded="false">Settings</button>
        <button class="settings-trigger" id="settings-trigger" type="button" aria-label="Open settings" aria-controls="settings-panel" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.15a3.85 3.85 0 1 0 0 7.7 3.85 3.85 0 0 0 0-7.7Zm9 4.9v-2.1l-2.17-.52a7.3 7.3 0 0 0-.68-1.64l1.16-1.91-1.49-1.49-1.91 1.16a7.3 7.3 0 0 0-1.64-.68L13.75 3.7h-2.1l-.52 2.17a7.3 7.3 0 0 0-1.64.68L7.58 5.39 6.09 6.88l1.16 1.91a7.3 7.3 0 0 0-.68 1.64L4.4 10.95v2.1l2.17.52c.15.58.38 1.13.68 1.64l-1.16 1.91 1.49 1.49 1.91-1.16c.51.3 1.06.53 1.64.68l.52 2.17h2.1l.52-2.17a7.3 7.3 0 0 0 1.64-.68l1.91 1.16 1.49-1.49-1.16-1.91c.3-.51.53-1.06.68-1.64L21 13.05Z"/></svg>
        </button>
      </nav>
    </header>

    <main>
      <section class="calculator-section" id="home" aria-label="Calculator">
        <div class="calculator-card">
          <div class="card-topline">
            <p class="eyebrow">EVERYDAY PRECISION</p>
            <div class="view-tabs" role="tablist" aria-label="Calculator views">
              <button class="view-tab is-selected" id="calculator-tab" type="button" role="tab" aria-selected="true" aria-controls="calculator-view" data-view="calculator">Calculator</button>
              <button class="view-tab" id="history-tab" type="button" role="tab" aria-selected="false" aria-controls="history-view" data-view="history">History <span class="history-count" id="history-count">0</span></button>
            </div>
          </div>

          <section class="calculator-view" id="calculator-view" role="tabpanel" aria-labelledby="calculator-tab">
            <div class="display" aria-live="polite" aria-atomic="true">
              <p class="expression" id="expression" aria-label="Current expression"></p>
              <p class="result" id="result" aria-label="Result">0</p>
            </div>
            <div class="keypad" aria-label="Calculator keypad">
              <button class="key key-utility key-clear" type="button" data-action="clear" aria-label="Clear current calculation">CE</button>
              <button class="key key-utility" type="button" data-action="sign" aria-label="Change sign">+/−</button>
              <button class="key key-utility" type="button" data-action="percent" aria-label="Percent">%</button>
              <button class="key key-operator" type="button" data-action="operator" data-value="/" aria-label="Divide">÷</button>

              <button class="key" type="button" data-action="digit" data-value="7">7</button>
              <button class="key" type="button" data-action="digit" data-value="8">8</button>
              <button class="key" type="button" data-action="digit" data-value="9">9</button>
              <button class="key key-operator" type="button" data-action="operator" data-value="*" aria-label="Multiply">×</button>

              <button class="key" type="button" data-action="digit" data-value="4">4</button>
              <button class="key" type="button" data-action="digit" data-value="5">5</button>
              <button class="key" type="button" data-action="digit" data-value="6">6</button>
              <button class="key key-operator" type="button" data-action="operator" data-value="-" aria-label="Subtract">−</button>

              <button class="key" type="button" data-action="digit" data-value="1">1</button>
              <button class="key" type="button" data-action="digit" data-value="2">2</button>
              <button class="key" type="button" data-action="digit" data-value="3">3</button>
              <button class="key key-operator" type="button" data-action="operator" data-value="+" aria-label="Add">+</button>

              <button class="key" type="button" data-action="decimal" aria-label="Decimal point">.</button>
              <button class="key key-zero" type="button" data-action="digit" data-value="0">0</button>
              <button class="key key-operator key-equals" type="button" data-action="equals" aria-label="Equals">=</button>
            </div>
            <p class="keyboard-hint">Keyboard ready <span>·</span> Enter to calculate</p>
          </section>

          <section class="history-view" id="history-view" role="tabpanel" aria-labelledby="history-tab" hidden>
            <p class="history-notice">Calculation history is temporary and will be cleared when you refresh the page.</p>
            <div class="history-heading">
              <div>
                <p class="eyebrow">RECENT WORK</p>
                <h1>History</h1>
              </div>
              <button class="text-button" id="clear-history" type="button">Clear history</button>
            </div>
            <ol class="history-list" id="history-list" aria-label="Calculation history"></ol>
            <p class="empty-history" id="empty-history">Your calculations will appear here.</p>
          </section>
        </div>
      </section>

      <section class="features" id="features" aria-label="Calculator features">
        <p class="eyebrow">MADE FOR THE MOMENT</p>
        <p class="feature-copy">Thoughtful essentials. Clear results. No distractions.</p>
        <div class="feature-details">
          <span>Four everyday operations</span>
          <span>Keyboard friendly</span>
          <span>Temporary calculation history</span>
        </div>
      </section>
    </main>

    <aside class="settings-panel" id="settings-panel" aria-labelledby="settings-title" aria-hidden="true">
      <div class="settings-panel-header">
        <div>
          <p class="eyebrow">PERSONALIZE</p>
          <h2 id="settings-title">Settings</h2>
        </div>
        <button class="icon-button" id="close-settings" type="button" aria-label="Close settings">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="setting-row">
        <div>
          <span class="setting-name">Light appearance</span>
          <span class="setting-description">Switch to a softer palette</span>
        </div>
        <label class="switch">
          <input id="theme-toggle" type="checkbox" aria-label="Enable light theme">
          <span class="switch-track" aria-hidden="true"></span>
        </label>
      </div>
      <div class="setting-row">
        <div>
          <span class="setting-name">Sound effects</span>
          <span class="setting-description" id="sound-description">A quiet tone with each key</span>
        </div>
        <label class="switch">
          <input id="sound-toggle" type="checkbox" aria-label="Enable sound effects">
          <span class="switch-track" aria-hidden="true"></span>
        </label>
      </div>
      <p class="settings-footnote">Settings apply for this visit only.</p>
    </aside>
    <button class="panel-backdrop" id="panel-backdrop" type="button" aria-label="Close settings" tabindex="-1"></button>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  </body>
</html>
```

**Path: `style.css`**

```css
:root {
  color-scheme: dark;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --page: #242424;
  --card: #050505;
  --card-edge: #303030;
  --text: #f5f5f7;
  --muted: #8e8e93;
  --key: #333336;
  --key-hover: #4a4a4d;
  --utility: #a5a5a8;
  --utility-text: #111113;
  --accent: #ff9f0a;
  --accent-hover: #ffb340;
  --line: #303033;
  --panel: #171719;
  --shadow: 0 28px 90px rgb(0 0 0 / 35%);
}

html[data-theme="light"] {
  color-scheme: light;
  --page: #e8e5df;
  --card: #f8f6f1;
  --card-edge: #d8d2c8;
  --text: #22201c;
  --muted: #777168;
  --key: #e8e5df;
  --key-hover: #dcd7ce;
  --utility: #d7d1c6;
  --utility-text: #24211b;
  --accent: #d98200;
  --accent-hover: #ef970a;
  --line: #e6e1d8;
  --panel: #f8f6f1;
  --shadow: 0 28px 90px rgb(40 35 25 / 15%);
}

* {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  scroll-behavior: smooth;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  overflow-x: hidden;
  background: var(--page);
  color: var(--text);
  transition: background-color 220ms ease, color 220ms ease;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

button {
  color: inherit;
  font: inherit;
}

button:focus-visible,
a:focus-visible,
input:focus-visible + .switch-track {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 82px;
  padding: 0 clamp(22px, 5vw, 72px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: var(--text);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.18em;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid var(--accent);
  border-radius: 50%;
  color: var(--accent);
  font-family: Georgia, serif;
  font-size: 15px;
  letter-spacing: 0;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: clamp(18px, 3vw, 38px);
}

.nav-link {
  color: var(--muted);
  font-size: 12px;
  text-decoration: none;
  transition: color 180ms ease;
}

.nav-settings-link {
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--text);
}

.settings-trigger,
.icon-button {
  display: grid;
  width: 38px;
  height: 38px;
  padding: 9px;
  place-items: center;
  border: 1px solid var(--card-edge);
  border-radius: 50%;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: color 180ms ease, border-color 180ms ease, background 180ms ease;
}

.settings-trigger:hover,
.icon-button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.settings-trigger svg,
.icon-button svg {
  width: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

main {
  display: flex;
  min-height: calc(100vh - 82px);
  flex-direction: column;
  align-items: center;
  padding: 22px 20px 34px;
}

.calculator-section {
  display: grid;
  width: 100%;
  flex: 1 0 auto;
  place-items: center;
}

.calculator-card {
  width: min(100%, 390px);
  padding: 24px 25px 20px;
  border: 1px solid var(--card-edge);
  border-radius: 28px;
  background: var(--card);
  box-shadow: var(--shadow);
  transition: background-color 220ms ease, border-color 220ms ease;
}

.card-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.eyebrow {
  margin: 0;
  color: var(--accent);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.19em;
}

.view-tabs {
  display: flex;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--page);
}

.view-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border: 0;
  border-radius: 15px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 10px;
  transition: background 180ms ease, color 180ms ease;
}

.view-tab:hover {
  color: var(--text);
}

.view-tab.is-selected {
  background: var(--card);
  color: var(--text);
  box-shadow: 0 1px 5px rgb(0 0 0 / 15%);
}

.history-count {
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.display {
  display: flex;
  min-height: 137px;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 20px 2px 18px;
  overflow: hidden;
  text-align: right;
}

.expression {
  width: 100%;
  min-height: 21px;
  margin: 0 0 5px;
  overflow: hidden;
  color: var(--muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result {
  max-width: 100%;
  margin: 0;
  overflow: hidden;
  font-size: clamp(42px, 14vw, 68px);
  font-weight: 300;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.055em;
  line-height: 1.1;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result.is-updated {
  animation: result-in 240ms ease-out;
}

.result.is-error {
  font-size: clamp(20px, 7vw, 32px);
  letter-spacing: -0.035em;
}

@keyframes result-in {
  from { opacity: 0.45; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.key {
  display: grid;
  width: 100%;
  aspect-ratio: 1;
  place-items: center;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 50%;
  background: var(--key);
  color: var(--text);
  cursor: pointer;
  font-size: 20px;
  font-weight: 450;
  transition: transform 110ms ease, background-color 160ms ease, color 160ms ease, border-color 160ms ease;
  user-select: none;
}

.key:hover {
  background: var(--key-hover);
}

.key:active {
  transform: scale(0.94);
}

.key-utility {
  background: var(--utility);
  color: var(--utility-text);
  font-size: 15px;
  font-weight: 550;
  text-align: center;
}

.key-utility:hover {
  background: var(--utility);
  color: var(--utility-text);
  filter: brightness(0.9);
}

.key-clear:hover {
  background: #e8483f;
  color: #fff;
  filter: none;
}

.key-operator {
  border-color: transparent;
  background: var(--utility);
  color: var(--utility-text);
  font-size: 23px;
}

.key-operator:hover {
  border-color: transparent;
  background: var(--utility);
  color: var(--utility-text);
  filter: brightness(0.9);
}

.key-equals {
  grid-column: span 2;
  aspect-ratio: auto;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
}

.key-equals:hover {
  background: var(--accent-hover);
  filter: none;
}

.key-zero {
  aspect-ratio: 1;
  padding: 0;
  border-radius: 50%;
}

.keyboard-hint {
  margin: 18px 0 0;
  color: var(--muted);
  font-size: 10px;
  text-align: center;
}

.keyboard-hint span {
  padding: 0 5px;
  color: var(--accent);
}

.history-view {
  min-height: 398px;
  padding-top: 20px;
}

.history-notice {
  margin: 0 0 22px;
  padding: 11px 12px;
  border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 7%, transparent);
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

.history-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
}

.history-heading h1,
.settings-panel h2 {
  margin: 5px 0 0;
  font-size: 24px;
  font-weight: 450;
  letter-spacing: -0.04em;
}

.text-button {
  padding: 7px 0 7px 10px;
  border: 0;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 11px;
  transition: color 160ms ease;
}

.text-button:hover {
  color: var(--accent);
}

.history-list {
  display: grid;
  max-height: 274px;
  gap: 8px;
  margin: 0;
  padding: 0 2px 0 0;
  overflow: auto;
  list-style: none;
}

.history-entry {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  transition: border-color 160ms ease, background 160ms ease;
}

.history-entry:hover {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 5%, transparent);
}

.history-entry-expression {
  display: block;
  overflow: hidden;
  color: var(--muted);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.history-entry-result {
  display: block;
  margin-top: 4px;
  color: var(--text);
  font-size: 17px;
  font-variant-numeric: tabular-nums;
}

.empty-history {
  margin: 62px 0 0;
  color: var(--muted);
  font-size: 12px;
  text-align: center;
}

.features {
  width: min(100%, 690px);
  padding: 26px 8px 0;
  text-align: center;
}

.feature-copy {
  margin: 9px 0 14px;
  color: var(--text);
  font-size: 14px;
  font-weight: 350;
}

.feature-details {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 22px;
  color: var(--muted);
  font-size: 10px;
}

.settings-panel {
  position: fixed;
  z-index: 5;
  top: 0;
  right: 0;
  width: min(100%, 360px);
  height: 100dvh;
  padding: 31px 27px;
  border-left: 1px solid var(--card-edge);
  background: var(--panel);
  box-shadow: -20px 0 70px rgb(0 0 0 / 25%);
  transform: translateX(105%);
  transition: transform 260ms cubic-bezier(0.2, 0.75, 0.25, 1), background-color 220ms ease;
}

.settings-panel.is-open {
  transform: translateX(0);
}

.settings-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 31px;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 19px 0;
  border-top: 1px solid var(--line);
}

.setting-name,
.setting-description {
  display: block;
}

.setting-name {
  font-size: 13px;
}

.setting-description,
.settings-footnote {
  margin-top: 5px;
  color: var(--muted);
  font-size: 11px;
}

.settings-footnote {
  margin-top: 18px;
}

.switch {
  position: relative;
  display: inline-flex;
  flex: 0 0 auto;
  cursor: pointer;
}

.switch input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.switch-track {
  width: 42px;
  height: 24px;
  border: 1px solid var(--card-edge);
  border-radius: 99px;
  background: var(--key);
  transition: background 180ms ease, border-color 180ms ease;
}

.switch-track::after {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--muted);
  content: "";
  transition: transform 180ms ease, background 180ms ease;
}

.switch input:checked + .switch-track {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 28%, var(--key));
}

.switch input:checked + .switch-track::after {
  background: var(--accent);
  transform: translateX(18px);
}

.panel-backdrop {
  position: fixed;
  z-index: 4;
  inset: 0;
  display: block;
  border: 0;
  background: rgb(0 0 0 / 42%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 240ms ease;
}

.panel-backdrop.is-visible {
  opacity: 1;
  pointer-events: auto;
}

.toast {
  position: fixed;
  z-index: 8;
  right: 20px;
  bottom: 20px;
  max-width: calc(100vw - 40px);
  padding: 11px 15px;
  border: 1px solid var(--card-edge);
  border-radius: 11px;
  background: var(--panel);
  color: var(--text);
  font-size: 12px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 180ms ease, transform 180ms ease;
}

.toast.is-visible {
  opacity: 1;
  transform: translateY(0);
}

[hidden] {
  display: none !important;
}

@media (max-width: 480px) {
  .site-header {
    min-height: 68px;
    padding: 0 18px;
  }

  .brand {
    gap: 8px;
    font-size: 10px;
    letter-spacing: 0.13em;
  }

  .brand-mark {
    width: 25px;
    height: 25px;
  }

  .site-nav {
    gap: 14px;
  }

  .nav-link {
    font-size: 11px;
  }

  .settings-trigger {
    width: 34px;
    height: 34px;
    padding: 7px;
  }

  main {
    min-height: calc(100vh - 68px);
    padding: 14px 14px 25px;
  }

  .calculator-card {
    padding: 19px 17px 17px;
    border-radius: 24px;
  }

  .keypad {
    gap: clamp(8px, 3vw, 12px);
  }

  .key {
    font-size: clamp(17px, 5vw, 20px);
  }

  .key-utility {
    font-size: 13px;
  }

  .display {
    min-height: 128px;
  }

  .features {
    padding-top: 22px;
  }

  .feature-details {
    gap: 8px 13px;
  }
}

@media (max-width: 360px) {
  .site-header {
    padding: 0 12px;
  }

  .brand {
    gap: 6px;
    font-size: 9px;
    letter-spacing: 0.1em;
  }

  .brand-mark {
    width: 23px;
    height: 23px;
  }

  .site-nav {
    gap: 8px;
  }

  .nav-link {
    font-size: 10px;
  }

  .settings-trigger {
    width: 31px;
    height: 31px;
    padding: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Path: `script.js`**

```javascript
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
```

## OUTPUT
Dark mode:
<img width="1920" height="1080" alt="Screenshot 2026-12-03 023726" src="https://github.com/user-attachments/assets/71b1334c-7e60-4a95-a5a7-12ea67ec67c6" />

Settings Page:
<img width="1920" height="1080" alt="Screenshot 2026-12-03 023341" src="https://github.com/user-attachments/assets/04cfa06c-9074-4fc4-bba8-3adb735c5d41" />

Successful arithmetic operation:
<img width="1920" height="1080" alt="Screenshot 2026-12-03 023304" src="https://github.com/user-attachments/assets/ffcade13-e608-4953-aeff-23556a1bf377" />

Calculation History:
<img width="1920" height="1080" alt="Screenshot 2026-12-03 023321" src="https://github.com/user-attachments/assets/e87df7d8-356f-4ca0-b240-facd8b5a0dae" />

Division-by-zero handling:

<img width="1920" height="1080" alt="Screenshot 2026-12-03 023222" src="https://github.com/user-attachments/assets/68d633f7-4f18-4fca-8935-9bce7b5cdc21" />

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
