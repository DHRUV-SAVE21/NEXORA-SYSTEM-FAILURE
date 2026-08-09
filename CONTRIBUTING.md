# Contributing Guide

Thank you for contributing to the Nexora debugging challenge! To maintain a clean and reviewable repository, please follow these guidelines when writing code and submitting fixes.

## Directory Structure

To keep the application organized, please preserve the existing file layout:

* **`/index.html`**: The single entry point containing the webpage structure and sections.
* **`/css/style.css`**: Core typography, layout grids, components, and color variables.
* **`/css/responsive.css`**: Media queries and adjustments for mobile/tablet responsive layouts.
* **`/js/data.js`**: Contains static data arrays.
* **`/js/state.js`**: Contains functions and definitions for managing local state (saved items and passes).
* **`/js/utils.js`**: Reusable utility functions.
* **`/js/app.js`**: Main entry logic, DOM event mapping, and component initialization.

---

## Coding Standards

### 1. HTML
- Use semantic markup where appropriate (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- Ensure all interactive elements have unique and descriptive IDs or class bindings.
- Maintain consistent indentation (2 or 4 spaces).

### 2. CSS
- Use the CSS custom properties (variables) defined in `:root` of `css/style.css` for colors, shadows, and fonts.
- Avoid inline CSS styles.
- Organize your layout styling using modern CSS Grid and Flexbox.
- Place all screen size/responsive adjustments in `css/responsive.css`.

### 3. JavaScript
- Do not import external packages or use build/bundler steps unless they are natively supported by modern browsers.
- Use ES6+ syntax (`const`, `let`, arrow functions, template literals).
- Avoid modifying the core structure of the mock data array in `js/data.js`.
- Make sure to keep your changes clean, documented, and focused solely on resolving the bugs.

---

## Pull Request Guidelines

1. Ensure your local environment is clean and updated.
2. Run your changes locally on multiple simulated device viewports in your browser dev tools.
3. Verify that your fixes do not break existing functional features.
4. Ensure your PR description is filled out completely using the provided pull request template.
