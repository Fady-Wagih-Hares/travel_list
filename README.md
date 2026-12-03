
# 🌴 Far Away — Travel Packing List (`travel_list`)

An interactive React travel packing list web application built with **Vite** and styled with custom CSS and **SweetAlert2**. Users can add trip items with quantities, track packed status, sort items dynamically, remove individual items, clear the entire list with confirmation modals, and monitor packing progress in real time.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [Architecture & Data Flow](#architecture--data-flow)
  - [Component Hierarchy](#component-hierarchy)
  - [Item Data Model](#item-data-model)
  - [Component Reference](#component-reference)
- [Styling & Responsive Design](#styling--responsive-design)
- [Configuration Files](#configuration-files)
- [Implementation Notes](#implementation-notes)

---

## Features

- **Add Packing Items**: Select a quantity (`1`–`20`) and enter an item description to append it to the packing list (empty descriptions are ignored).
- **Toggle Packed Status**: Check or uncheck items to mark them as packed, applying a strikethrough style to completed items.
- **Delete Individual Items**: Remove a single item from the list using its delete (`❌`) button.
- **Dynamic Sorting (Derived State)**: Sort the displayed list without mutating the underlying state:
  - **Input Order** (`input`) — preserves the order items were added.
  - **Description** (`description`) — sorts alphabetically using `localeCompare`.
  - **Packed Status** (`packed`) — groups unpacked items before packed items.
- **Clear List with Confirmation**: Uses dark-themed **SweetAlert2** dialogs to confirm before emptying the list (ignored when the list is already empty) and displays a confirmation message afterward.
- **Live Packing Statistics**: Dynamically calculates total items, packed count, and completion percentage, showing contextual messages for empty, in-progress, and 100% packed states.
- **Responsive Layout**: Adapts across desktop, tablet (`<= 900px`), and mobile (`<= 600px`) viewports using CSS Grid, Flexbox, and `100dvh` viewport sizing.

---

## Tech Stack

| Category | Technology / Package | Version |
| --- | --- | --- |
| UI Library | `react`, `react-dom` | `^19.2.6` |
| Build Tool & Dev Server | `vite`, `@vitejs/plugin-react` | `^8.0.12` / `^6.0.1` |
| Modal Dialogs | `sweetalert2` | `^11.26.25` |
| Linting | `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` | `^10.3.0` |
| Fonts | Google Fonts (`Monoton`, `Quicksand`) | Loaded via CSS |

---

## Project Structure

```text
travel_list/
├── public/
│   └── assets/                # Static assets directory (currently empty)
├── src/
│   ├── Components/
│   │   ├── Form.jsx           # Controlled form for creating new packing items
│   │   ├── Item.jsx           # Individual list item with checkbox, quantity/label, and delete button
│   │   ├── Logo.jsx           # Application title banner
│   │   ├── PackingList.jsx    # Item grid, sorting selector, and SweetAlert2 clear-list handler
│   │   └── Stats.jsx          # Footer displaying derived packing progress metrics
│   ├── App.jsx                # Root component holding lifted item state and update handlers
│   ├── index.css              # Global styles, layout grid, SweetAlert2 overrides, and media queries
│   └── main.jsx               # React DOM entry point rendering <App /> inside <StrictMode>
├── .gitignore                 # Ignores logs, node_modules, dist builds, local env files, and IDE folders
├── eslint.config.js           # ESLint flat configuration for JS/JSX files
├── index.html                 # HTML shell mounting #root and loading /src/main.jsx
├── package.json               # Project metadata, scripts, and dependencies (ESM)
├── package-lock.json          # Locked dependency tree
└── vite.config.js             # Vite configuration with React plugin
```

---

## Getting Started

### Prerequisites

- **Node.js** (compatible with Vite 8 and React 19)
- **npm** (comes bundled with Node.js)

### Installation

1. Navigate to the project root directory:
   ```bash
   cd travel_list
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts

Defined in `package.json`:

| Command | Script | Description |
| --- | --- | --- |
| `npm run dev` | `vite` | Starts the local Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | `vite build` | Bundles the application for production into `dist/`. |
| `npm run lint` | `eslint .` | Runs ESLint across all `.js` and `.jsx` files (ignoring `dist`). |
| `npm run preview` | `vite preview` | Serves the production build locally for previewing. |

---

## Architecture & Data Flow

State is lifted to the root `App` component (`src/App.jsx`) and flows downward via props, while child components trigger immutable updates through callback handlers.

### Component Hierarchy

```text
main.jsx (StrictMode)
 └── App (state: item[])
      ├── Logo
      ├── Form (props: item, onAddItems; local state: description, quantity)
      ├── PackingList (props: item, onToggleItem, onDeleteItem, setItem; local state: sortBy)
      │    └── Item (props: item, onDeleteItem, onToggleItem)
      └── Stats (props: item)
```

### Item Data Model

Each entry stored in `App`'s `item` array has the following shape (constructed in `src/Components/Form.jsx`):

```js
{
  id: 1700000000000,   // Number — generated via Date.now()
  description: "Socks", // String — item name entered in the text input
  quantity: 12,         // Number (or "1" string after form reset) — selected from 1..20
  packed: false         // Boolean — packing status
}
```

### Component Reference

#### `src/main.jsx` & `index.html`
- `index.html` sets the document title to `travel_list`, links `/favicon.svg`, provides `<div id="root"></div>`, and loads `/src/main.jsx` as an ES module.
- `src/main.jsx` imports `src/index.css` and mounts `<App />` wrapped in `React.StrictMode` via `createRoot`.

#### `src/App.jsx`
- Holds the packing list array in `const [item, setItem] = useState([])`.
- **`handleAddItems(item)`**: Appends a new item immutably (`setItem((items) => [...items, item])`).
- **`handleDeleteItem(id)`**: Removes the item matching `id` via `.filter(...)`.
- **`handleToggleItem(id)`**: Flips the `packed` boolean on the matching item via `.map(...)`.
- Renders `.app` containing `<Logo />`, `<Form />`, `<PackingList />`, and `<Stats />`.

#### `src/Components/Logo.jsx`
- Renders the static header banner: `<h1>🌴Far Away 💼</h1>`.

#### `src/Components/Form.jsx`
- Manages controlled input state for `description` (`""`) and `quantity` (`1`).
- Renders a `<select>` dropdown with options `1` through `20` and a text `<input>` (`placeholder="Item..."`).
- On submit (`handleSubmission`):
  - Calls `e.preventDefault()`.
  - Returns early if `description` is empty.
  - Creates `newItem` with `packed: false` and `id: Date.now()`.
  - Resets `description` to `""` and `quantity` to `"1"`, then invokes `onAddItems(newItem)`.

#### `src/Components/PackingList.jsx`
- Manages local `sortBy` state (`"input"` by default).
- Computes `sortedItems` as **derived state** using `.slice()` before `.sort()` so the original state array is never mutated:
  - `"input"`: Uses `item` as-is.
  - `"description"`: `item.slice().sort((a, b) => a.description.localeCompare(b.description))`.
  - `"packed"`: `item.slice().sort((a, b) => Number(a.packed) - Number(b.packed))`.
- Maps `sortedItems` to `<Item />` components inside `<ul>` using `item.id` as the React `key`.
- **`handleClearList`**: If `item.length !== 0`, displays a dark-themed SweetAlert2 warning prompt (`Swal.fire(...)`). Upon user confirmation, clears all items (`setItem([])`) and shows a `"Deleted!"` success modal.

#### `src/Components/Item.jsx`
- Renders a `<li>` containing:
  - A checkbox input calling `onToggleItem(item.id)` on change.
  - A `<span>` with conditional `textDecoration: "line-through"` when `item.packed` is truthy, displaying `{item.quantity} {item.description}` and a `❌` button calling `onDeleteItem(item.id)`.

#### `src/Components/Stats.jsx`
- Computes derived summary values from `item`:
  - **Empty list** (`!item.length`): Displays `"Starting Adding Some Items To Your Packing List 🚀"`.
  - **All packed** (`percentageNumber === 100`): Displays `"You Got Everything! Ready To Go ✈️"`.
  - **Partially packed**: Displays `"💼 You Have {numItems} Items On Your List, And You Already Packed {numPacked} ({percentageNumber}%)"`, where `percentageNumber = Math.round((numPacked / numItems) * 100)`.

---

## Styling & Responsive Design

All styles live in `src/index.css`:

- **Imports**: Loads Google Fonts (`Monoton` for `h1` and `Quicksand` for UI text) and `sweetalert2/dist/sweetalert2.min.css`.
- **Base Scale**: `html { font-size: 62.5%; }` (`1rem = 10px` baseline) with `body` at `2.4rem`.
- **Page Layout**: `.app` uses `height: 100dvh` and CSS Grid (`grid-template-rows: auto auto 1fr auto`) so the header, form, expandable list area, and stats footer fill the viewport cleanly.
- **Color Palette**:
  - Header (`h1`): `#f4a226`
  - Add Form (`.add-form`): `#e5771f`
  - List Area (`.list`): `#5a3e2b` background with `#ffebb3` text
  - Buttons / Inputs / Selects: `#ffebb3` background with `#5a3e2b` text and `10rem` pill radius
  - Add Button & Stats Footer: `#76c7ad`
  - Checkbox Accent: `#e5771f`
- **Grid & Breakpoints**:
  - `.list ul` uses `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`.
  - `@media (max-width: 900px)`: Scales down heading font size and expands `.list ul` width to `95%`.
  - `@media (max-width: 600px)`: Reduces root font size to `55%`, wraps `.add-form`, switches `.list ul` to a single column, stacks `.actions` vertically, and adjusts `.stats` and SweetAlert2 modal sizing (`.swal-custom-popup`, `.swal-custom-title`, `.swal-custom-text`, `.swal-custom-button`).

---

## Configuration Files

- **`vite.config.js`**: Registers `@vitejs/plugin-react` with default Vite settings.
- **`eslint.config.js`**: Uses ESLint 10 flat config (`defineConfig`), ignoring `dist/`, and applies `js.configs.recommended`, `reactHooks.configs.flat.recommended`, and `reactRefresh.configs.vite` to `**/*.{js,jsx}` with browser globals and JSX enabled.
- **`.gitignore`**: Excludes log files, `node_modules`, `dist`, `dist-ssr`, `*.local`, and editor configurations (`.vscode/*`, `.idea`, `.DS_Store`, etc.).

---

## Implementation Notes

- **In-Memory Persistence**: Packing list items are stored solely in React `useState` in `App.jsx` and are not persisted to `localStorage` or a backend API; refreshing the page resets the list.
- **SweetAlert2 Import Path**: `src/Components/PackingList.jsx` imports SweetAlert2 directly from `./../../node_modules/sweetalert2/src/sweetalert2` rather than the package specifier `"sweetalert2"`.
- **Checkbox & Quantity Types**: `Item.jsx` binds `value={item.packed}` rather than `checked={item.packed}` on `<input type="checkbox" />`, and `Form.jsx` resets `quantity` to `"1"` (string) after submission while coercing selections to numbers via `+e.target.value`.
- **Debug Logging**: `Form.jsx` contains `console.log` statements for `item`, `e.target`, and `newItem`.
- **Favicon Reference**: `index.html` links `/favicon.svg`, though `public/` currently only contains an empty `assets/` directory.
