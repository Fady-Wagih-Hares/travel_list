```markdown
# 🌴 Far Away — Travel Packing List

A lightweight, responsive travel packing list application built with **React** to help travelers plan, organize, and track items before a trip. Developed as part of mastering core React mental models, focusing on controlled elements, state lifting, derived state, and clean component architecture.

---

## 🚀 Features

- **Item Management:** Add items with customizable quantities (1–20) via controlled input forms.
- **Dynamic Packing Status:** Check off packed items in real time with strike-through visual feedback.
- **Item Removal & List Reset:** Delete individual items or clear the entire packing list with a confirmation safeguard.
- **Smart Sorting:** Sort items on the fly by:
  - Input order (default)
  - Description (alphabetical)
  - Packed status (unpacked first vs. packed)
- **Derived Statistics:** Real-time summary footer tracking total items, number of packed items, and completion percentage without redundant state synchronization.
- **Conditional UI Feedback:** Dynamic messaging based on list state (empty list prompts vs. 100% completion celebration).

---

## 🛠️ Tech Stack

- **Framework / Library:** React 18 / 19
- **Build Tool:** Vite
- **Styling:** Custom CSS3 (Flexbox, responsive layout)
- **Language:** JavaScript (ES6+)

---

## 🧠 Key React Concepts Applied

- **Controlled Components:** Form inputs and dropdown selects strictly bound to and managed via local React component state.
- **State Lifting:** Moving shared state up to the nearest common ancestor (`App`) to orchestrate communication between sibling components (`Form`, `PackingList`, `Stats`).
- **Derived State:** Computing totals, percentages, and completed item counts on each render rather than storing redundant values in state, eliminating state synchronization bugs.
- **Conditional Rendering:** Dynamically rendering badges, strike-through text, and context-aware status messages based on current completion metrics.

---

## 📂 Project Structure

```text
travel_list/
├── public/
├── src/
│   ├── components/
│   │   ├── Logo.jsx          # App branding header
│   │   ├── Form.jsx          # Item addition form & controlled inputs
│   │   ├── PackingList.jsx   # List rendering, sorting controls & clear action
│   │   ├── Item.jsx          # Individual item component (toggle & delete)
│   │   └── Stats.jsx         # Derived summary statistics footer
│   ├── App.jsx               # Root component & central state container
│   ├── index.css             # Global styling
│   └── main.jsx              # React entry point
├── package.json
├── vite.config.js
└── README.md

```

---

## ⚡ Getting Started

### Prerequisites

Make sure you have **Node.js** (v18 or higher recommended) and **npm** installed on your system.

### Installation

1. **Clone the repository:**
```bash
git clone [https://github.com/Fady-Wagih-Hares/travel_list.git](https://github.com/Fady-Wagih-Hares/travel_list.git)
cd travel_list

```


2. **Install dependencies:**
```bash
npm install

```


3. **Start the local development server:**
```bash
npm run dev

```


4. **Build for production:**
```bash
npm run build

```



---

## 📄 License

This project is open source and available under the [MIT License](https://www.google.com/search?q=LICENSE).

```

```
