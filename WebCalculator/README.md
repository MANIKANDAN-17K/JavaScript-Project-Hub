# ⚡ JS Calculator

A simple calculator project built to help you **learn JavaScript** from scratch.
Each file is separated by responsibility and heavily commented so you can follow along easily.

---

## 📁 Project Structure

```
calculator/
├── index.html    → Structure (HTML)
├── style.css     → Appearance (CSS)
├── script.js     → Logic & behaviour (JavaScript)
└── README.md     → You are here!
```

---

## 🚀 How to Run

1. Download or clone this project folder.
2. Open `index.html` in any web browser (Chrome, Firefox, Edge, etc.).
3. That's it — no installs, no server needed!

---

## 🎮 How to Use

| Action         | Mouse              | Keyboard        |
|----------------|--------------------|-----------------|
| Enter numbers  | Click number buttons | `0` – `9`     |
| Add decimal    | Click `.`          | `.`             |
| Add            | Click `+`          | `+`             |
| Subtract       | Click `−`          | `-`             |
| Multiply       | Click `×`          | `*`             |
| Divide         | Click `÷`          | `/`             |
| Calculate      | Click `=`          | `Enter` or `=`  |
| Clear all      | Click `AC`         | `Escape`        |
| Percentage     | Click `%`          | `%`             |
| Toggle sign    | Click `+/-`        | —               |

---

## 📚 JavaScript Concepts You'll Learn

Go through `script.js` and look for the numbered sections:

### 1. Variables & State
```js
let currentInput  = '0';
let previousInput = '';
let operator      = null;
```
Variables store data. `let` allows the value to change later.

---

### 2. DOM Manipulation
```js
const resultEl = document.getElementById('result');
resultEl.textContent = currentInput;
```
`document.getElementById()` selects an HTML element.
`.textContent` changes what text is shown inside it.

---

### 3. Functions
```js
function appendNumber(num) { ... }
function calculate() { ... }
```
Functions are reusable blocks of code. Each button calls a function.

---

### 4. String & Number Conversion
```js
const a = parseFloat(previousInput);  // "42"  →  42
currentInput = String(answer);        //  42   → "42"
```
The display uses strings, but math needs real numbers. You convert between them.

---

### 5. Switch Statement
```js
switch (operator) {
  case '+': answer = a + b; break;
  case '-': answer = a - b; break;
  ...
}
```
A clean way to handle multiple possible values of a variable.

---

### 6. Conditionals (if / else)
```js
if (b === 0) {
  currentInput = 'Error';
}
```
Used to handle edge cases like dividing by zero.

---

### 7. Event Listeners
```js
document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') calculate();
});
```
Listens for user actions (like pressing a key) and responds to them.

---

### 8. Floating Point Fix
```js
answer = parseFloat(answer.toFixed(10));
```
JavaScript has a quirk: `0.1 + 0.2 = 0.30000000000000004`.
`toFixed(10)` rounds to 10 decimal places to clean this up.

---

## 💡 Challenge Ideas (Next Steps)

Once you understand the code, try adding these features:

- [ ] **Backspace button** — delete the last digit typed
- [ ] **Calculation history** — show a list of past calculations
- [ ] **Dark/Light theme toggle** — use CSS variables and JS to switch themes
- [ ] **Sound effects** — play a click sound on button press using the Web Audio API
- [ ] **Animations** — animate the display when a result is shown

---

## 🧠 File Responsibilities (Separation of Concerns)

| File         | Responsibility                          |
|--------------|-----------------------------------------|
| `index.html` | Defines the structure and layout        |
| `style.css`  | Controls colours, spacing, and fonts    |
| `script.js`  | Handles all logic and interactivity     |

Keeping these separate is a best practice called **Separation of Concerns**.

---

## 🛠️ Built With

- HTML5
- CSS3 (Grid layout)
- Vanilla JavaScript (no libraries!)

---

Happy coding! 🎉