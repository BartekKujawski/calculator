# Calculator

A simple calculator built with vanilla JavaScript, HTML, and CSS. I made this project to practice DOM manipulation, event handling, and managing state in a small app.

## Demo

Just open `index.html` in your browser — no installation, no dependencies.

## Features

- Four basic operations: addition, subtraction, multiplication, and division
- Decimal number support (`.` button)
- `AC` button — clears everything and resets the calculator
- `DEL` button — removes the last entered digit
- A secondary display that shows the current expression (e.g. `12 + 5 =`)
- Keyboard support — you can use the calculator without a mouse
- Division-by-zero protection (shows `Undefined` instead of crashing)
- Long results are shortened so they fit on the screen

## Keyboard Shortcuts

| Key                | Action            |
| ------------------ | ----------------- |
| `0` – `9`          | Enter a digit     |
| `+`, `-`, `*`, `/` | Choose operator   |
| `.`                | Decimal point     |
| `Enter` or `=`     | Calculate result  |
| `Backspace`        | Delete last digit |
| `Escape`           | Clear everything  |

## How to Run

1. Clone or download the repository:
   ```bash
   git clone <repo-url>
   ```
2. Go into the project folder.
3. Open `index.html` in your browser (double-click, or use `Live Server` in VS Code).

## Project Structure

```
calculator/
├── index.html    # calculator markup
├── style.css     # styling and layout
├── main.js       # logic and event handling
└── README.md
```

## Built With

- **HTML5** — page structure
- **CSS3** — styling, grid layout, gradient background
- **JavaScript (ES6+)** — calculator logic, arrow functions, template literals
- **Google Fonts (Inter)** — typography

## What I Learned

While building this project, I figured out things like:

- how to manage app state using a few variables (`firstNumber`, `operator`, `displayValue`, `waitingForSecond`)
- how to listen for both keyboard and mouse events and tell them apart
- why floating-point numbers in JS can be unpredictable (e.g. `0.1 + 0.2`)
- how to split logic into small functions (`inputDigit`, `chooseOperator`, `calculate`) to keep the code readable
- how to lay things out with CSS Grid

## Possible Improvements

This is a basic version — here are some ideas I'd like to add when I have more time:

- [ ] History of past calculations
- [ ] Parentheses and proper operator precedence
- [ ] Light / dark mode
- [ ] Percentages and square root
- [ ] Better formatting for large numbers (thousands separators)
- [ ] Mobile / responsive layout

## License

Educational project — feel free to use and modify it.