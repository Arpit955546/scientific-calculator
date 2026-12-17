# Scientific Calculator

[**Open the calculator ↗**](https://arpit955546.github.io/scientific-calculator/) · [Try the examples](#examples) · [Run locally](#run-locally)

A browser calculator for arithmetic, trigonometry, square roots and base-10 logarithms. It uses vanilla JavaScript and runs entirely in the browser.

<p align="center">
  <a href="https://arpit955546.github.io/scientific-calculator/"><img src="./calculator-preview.jpg" width="640" alt="Scientific Calculator keypad with cos(60) entered in the display"></a>
</p>

## Examples

Angles are in **degrees**. Function keys insert the opening parenthesis, so press `)` after the argument and then `=` to calculate.

| Calculation | Keys to press | Result |
| --- | --- | ---: |
| Grouped arithmetic | `( 7 + 5 ) × 3 =` | 36 |
| Sine of 90 degrees | `sin 9 0 ) =` | 1 |
| Square root plus base-10 logarithm | `√ 8 1 ) + log 1 0 0 ) =` | 11 |

Use **DEL** to remove the last character or **C** to clear the display. The keypad also includes **π** and **e**.

## How it works

- [index.html](./index.html) defines the display and keypad.
- [style.css](./style.css) controls the layout and button styles.
- [script.js](./script.js) handles input and evaluates expressions. It converts degrees to radians for JavaScript’s trigonometric functions and uses `Math.log10` for the log key.

## Run locally

~~~sh
git clone https://github.com/Arpit955546/scientific-calculator.git
cd scientific-calculator
~~~

Open `index.html` in a browser. No package installation or build step is required.
