# Fixed Issues Note

This document summarizes the steps taken to resolve the React Router errors and runtime issues in this project.

## Phase 1: Dependency & Compatibility Fix

**The Problem:** The project was missing `react-router-dom`, and installing the latest version (v7) caused "Module not found" and "export not found" errors due to incompatibility with `react-scripts` v5.

### Steps:
1.  **Stop the Dev Server**: `Ctrl+C` in the terminal.
2.  **Install Compatible Version**: Installed React Router v6.
    ```bash
    npm install react-router-dom@6
    ```
3.  **Clear Webpack Cache**: Stale references to v7 files in the cache were causing `ENOENT` errors.
    ```bash
    rm -rf node_modules/.cache
    ```
4.  **Restart Server**:
    ```bash
    npm start
    ```

---

## Phase 2: React JSX Attribute Corrections

**The Problem:** The `Home.js` file contained raw HTML which is invalid in JSX. Specifically, `class`, `tabindex`, and string-based `style` attributes caused runtime errors.

### Steps:
1.  **Convert Class**: Changed `class=` to `className=`.
2.  **Convert TabIndex**: Changed `tabindex=` to `tabIndex=`.
3.  **Convert Style Strings to Objects**: React requires `style` props to be objects, not strings.
    *   *Incorrect*: `style="font-size: 1rem;"`
    *   *Correct*: `style={{fontSize: '1rem'}}`

---

## Phase 3: Structural & White Page Fix

**The Problem:** Even after fixing attributes, the browser showed a white page. This was caused by rendering a `<body>` tag inside the React root and using non-self-closing tags.

### Steps:
1.  **Replace Body Tag**: Changed `<body>` and `</body>` in `Home.js` to `<div>` and `</div>`.
    > [!IMPORTANT]
    > In React, you cannot render a `<body>` tag inside a component that is mounted inside another element (like `<div id="root">`). This crashes the DOM rendering.
2.  **Fix Form Labels**: Changed `for=` to `htmlFor=`.
3.  **Self-Close Image Tags**: In JSX, `<img>` tags must be self-closing.
    *   *Incorrect*: `<img></img>`
    *   *Correct*: `<img />`

---

## Summary of Commands Used
| Goal | Command |
| :--- | :--- |
| Install Router | `npm install react-router-dom@6` |
| Clear Cache | `rm -rf node_modules/.cache` |
| Search for Errors | `grep -r "style=" src/` |
| Start Project | `npm start` |

The application should now be fully functional. Always remember to use **JSX naming conventions** (camelCase) and keep your component structure within a single parent `<div>` or Fragment!
