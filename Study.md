# 🧩 Main.jsx

`React.StrictMode` is a **helper component** that activates additional checks and warnings for its children during development.  
It doesn’t affect production builds or render anything visible — it’s purely for catching potential issues early.

---

## 🔍 What It Does

When you wrap components inside `React.StrictMode`, it enables the following checks:

1. **Unsafe lifecycle detection** — warns about deprecated lifecycle methods (e.g., `componentWillMount`) to prevent future compatibility issues.
2. **Unexpected side effects** — detects components causing side effects inside `render`, helping improve stability and performance.
3. **Legacy string ref warnings** — highlights usage of the old string ref API and suggests using callback refs instead.
4. **Legacy context API detection** — warns when using the outdated React context API before the introduction of `createContext()`.

---

## 🧠 Why It’s Useful

By using `React.StrictMode` during development, you:

- Catch potential problems before production.  
- Ensure better compatibility with upcoming React versions.  
- Maintain cleaner, more reliable component behavior.

Example:

```jsx
// Main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

# 🧭 App.jsx — Browser Routing (Page Navigation)

Browser routing in React (via **React Router**) lets you build multi-page apps that **don’t reload** when switching pages.  
It updates the URL and renders components dynamically, maintaining SPA (Single Page Application) behavior.

---

## ⚙️ Import Setup

To use routing, import:

```jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
```

- `<Router>` wraps the whole app to enable routing.  
- `<Routes>` contains all the route definitions.  
- `<Route>` maps a URL path to a component.

Example basic setup:

```jsx
// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import Applications from "./Applications";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
      </Routes>
    </Router>
  );
}

export default App;
```

---

## 🧩 Dynamic Routes

You can define routes with parameters for dynamic content:

```jsx
<Route path="/applications/:id" element={<AddApplication />} />
```

Here, `:id` is a **URL parameter** — for example `/applications/123`.  
Inside the component, you can access `id` using `useParams()` from `react-router-dom`.

---

## 🚀 Navigation Methods

There are two common ways to navigate between routes:

### 1. **Programmatic Navigation**

Useful for redirection after form submission or button click.

```jsx
import { useNavigate } from "react-router-dom";

function SomeComponent() {
  const navigate = useNavigate();
  navigate("/dashboard");
}
```

### 2. **Declarative Links**

Used for clickable navigation (like buttons or menu links).

```jsx
import { Link } from "react-router-dom";

<Link to="/dashboard">Go to Dashboard</Link>
```

---

## ✅ Summary

- `React.StrictMode` enables safe development checks.  
- `BrowserRouter`, `Routes`, and `Route` provide easy client-side navigation.  
- Use `useNavigate()` or `<Link>` for page transitions.  
- Dynamic routes let you handle path parameters like `/applications/:id`.

Together, **Main.jsx** and **App.jsx** form the foundation of React’s strict‑mode setup and routing system.

---

# React Context API — Global State Management

The **Context API** in React provides a way to share data across components **without prop drilling** — that is, without passing props down manually through every level of the component tree.

---

## ✅ When to Use

**Good for:**

- Theme (light/dark)  
- Authentication (logged‑in user)  
- Language or localization  

**Not ideal for:**

- Complex state logic (use state management libraries like Redux, Zustand, or Jotai instead)

---

## 💡 The Prop Drilling Problem

Example structure:

```jsx
<App>
  <Parent>
    <Child>
      <GrandChild />
    </Child>
  </Parent>
</App>
```

If the `App` component has user data (`user`) that `GrandChild` needs, we’d normally pass it through every level as props:

```jsx
<App user={user}>
  <Parent user={user}>
    <Child user={user}>
      <GrandChild user={user} />
    </Child>
  </Parent>
</App>
```

This quickly becomes messy — that’s where **Context API** helps.

---

## 🧩 Core Concepts

### 1. Create Context

We first create a context using `createContext()`.

```jsx
// UserContext.js
import { createContext } from "react";

export const UserContext = createContext();
```

> This doesn’t hold data by itself — it's just a container to share data globally.

---

### 2. Provide Context

Wrap your component tree with the context provider. The `value` prop holds the data you want to share.

```jsx
// App.jsx
import { UserContext } from "./UserContext";
import Parent from "./Parent";

function App() {
  const user = "Manas";

  return (
    <UserContext.Provider value={user}>
      <Parent />
    </UserContext.Provider>
  );
}

export default App;
```

Now, **any child** (no matter how deep) inside `<UserContext.Provider>` can access the `user` value.

---

### 3. Consume Context

Use the `useContext` hook in any child component that needs the shared data.

```jsx
// GrandChild.jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

function GrandChild() {
  const user = useContext(UserContext);

  return <h1>Hello, {user}</h1>;
}

export default GrandChild;
```

> You can call `useContext(UserContext)` in **any descendant** of the provider, no need to pass props manually.

---

## 🧠 Summary

- **`createContext()`** → Create the context object.  
- **`Context.Provider`** → Makes data available to its children.  
- **`useContext()`** → Access the data anywhere in the tree.

Use Context API for simple global states that multiple components need to read or update — without the hassle of prop drilling.

---

# —> React Toastify

React Toastify is a library used to show small popup notifications called toasts in React.

It is commonly used for:

- Success messages.  
- Error messages.  
- Warning messages.  
- Info messages.  

---

## In your app

```jsx
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
```

```jsx
<ToastContainer theme="dark" position="bottom-right" />
```

This component displays all toast notifications.

### Example

```jsx
import { toast } from 'react-toastify';

toast.success("Saved successfully");
toast.error("Something went wrong");
```

---

# Helper.js (Utils)

## 📌 Overview

The `utils` folder contains helper functions (**utility functions**) that are:

- Reusable  
- Independent of UI  
- Pure logic (no JSX, no components)  

The `helpers.js` file (inside the `utils` folder) contains reusable utility functions such as:

- `formatDate()`  
- `formatCurrency()`  
- `generateSmartId()`  

These functions are **exported** from the file and then **imported into different components** where needed.

Instead of writing logic like:

- formatting dates  
- formatting salary  
- generating IDs  

inside every component, you write them once in `helpers.js` and reuse them everywhere.

In your project it is used as:

1) **Formats Dates**  
   - Used in: `Dashboard`, `JobCard`, `JobDetails`  
   ```js
   formatDate("2024-01-10")
   // → "Jan 10, 2024"
   ```

2) **Formats Salary**  
   - Used in: `JobCard`, `JobDetails`  
   ```js
   formatCurrency(1500000, "INR")
   // → "₹15,00,000"
   ```

3) **Generate IDs**  
   - Used in: `AddApplication`  
   ```js
   generateSmartId("Google", "SWE", 3)
   // → "GO-S-3"
   ```

---

## 🔁 How Importing Works

### Step 1: Export Functions (in `helpers.js`)

```js
export const formatDate = (dateString) => { ... };
export const formatCurrency = (value, currency) => { ... };
export const generateSmartId = (company, role, count) => { ... };
```

👉 The `export` keyword makes these functions available outside this file.

---

### Step 2: Import Functions (in Components)

In any component where these functions are needed, they are imported like this:

```js
import { formatDate, formatCurrency } from '../utils/helpers';
```

👉 This imports specific functions from `helpers.js`.

---

## 📍 Real Usage Examples

### 1. JobCard Component

```js
import { formatDate, formatCurrency } from '../utils/helpers';

formatDate(appliedDate);
formatCurrency(salary, currency);
```

### 2. Dashboard Component

```js
import { formatDate } from '../utils/helpers';
```

### 3. AddApplication Component

```js
import { generateSmartId } from '../utils/helpers';
```

---

## 🔄 Data Flow

```text
helpers.js (defines functions)
        ↓
export
        ↓
component imports functions
        ↓
component calls function
        ↓
formatted data returned
        ↓
displayed in UI
```

---

## 🎯 Why This Approach?

- ✅ Avoids code duplication  
- ✅ Keeps components clean  
- ✅ Centralizes logic  
- ✅ Easy to maintain  
- ✅ Improves scalability  

---

## 🧠 Key Concept

This follows **Separation of Concerns**:

| Layer        | Responsibility |
|-------------|----------------|
| Components  | UI Rendering   |
| helpers.js  | Business Logic |

---

# api.js (Services)

**Services** = separate files where you write logic for APIs, data handling, or business rules.  
They help keep your components clean and focused on UI only.

Without services, your component becomes messy:  
- API logic is mixed with UI  
- Hard to reuse  
- Hard to test  

---

## 🔧 What does it do?

### 1. Fetch Data

```js
export const fetchMockApplications = async () => {
  const response = await axios.get('https://dummyjson.com/products?limit=12');
}
                OR
  useEffect(() => {
    fetch('https://api.example.com/jobs')
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);
```

👉 Uses **Axios** to get data or use **fetch** to get data.

---

### 2. Transform Data

```js
return products.map((product) => ({
  id: `DJ-${product.id}`,
  company: product.brand,
  role: product.title,
}));
```

👉 Converts API data → job application format.

---

### 3. Handle Errors

```js
catch (error) {
  return [];
}
```

👉 Prevents app crash.

---

## 📤 Export

```js
export const fetchMockApplications = async () => {};
```

👉 Named export.

---

## 📥 Import

```js
import { fetchMockApplications } from '../services/api';
```

👉 Used inside `ApplicationContext`.

---

## 🔁 Flow

```text
api.js → fetch data → ApplicationContext → store in state → UI displays
```

---

## Axios

What is Axios used for?

👉 Axios is mainly used to make HTTP requests (API calls).  
But it also provides extra features that make it better than basic methods like `fetch`.

🧠 Basic Use (What you said ✅)

```js
axios.get(url)
```

👉 Used to:

- GET data  
- POST data  
- PUT/PATCH (update)  
- DELETE  

---

## async & await (Quick Note)

- `sync` → code runs line by line, each task waits for the previous one.  
- `async` → code runs without blocking; async tasks can run in background (callback stack stores completed async tasks).

![App Screenshot](https://www.codemancers.com/images/asynchronous_js/javascript_eventloop_gif.gif)

- `async` → makes a function return a Promise  
- `await` → waits for a Promise to resolve  

### Example

```js
async function getData() {
  const res = await fetch('/api/data');
  const data = await res.json();
  console.log(data);
}
```

### Key Points

- Cleaner than `.then()`  
- `await` only works inside `async`  
- Use `try...catch` for errors  

---

# Hooks Folder

Hooks are special React functions that let you **use state, lifecycle, and other React features** inside simple function components.

---

### Before Hooks (class components)

```jsx
class Counter extends React.Component {
  state = { count: 0 };        // State
  componentDidMount() {}        // Lifecycle

  render() {
    return <button>{this.state.count}</button>;
  }
}
```

### With Hooks (function components)

```jsx
function Counter() {
  const [count, setCount] = useState(0);       // ← State as Hook
  useEffect(() => {});                         // ← Lifecycle as Hook

  return <button>{count}</button>;
}
```

---

## What Hooks Do

1. **State** (`useState`) → Remember data  
2. **Lifecycle** (`useEffect`) → Run code on mount/update/unmount  
3. **Context** (`useContext`) → Read global data  

**Hooks = React superpowers for function components.**

---

## Why Use Hooks?

- **Manage State** → Store/update data  
- **Handle Lifecycle** → Run code on load/update/unmount  
- **Reuse Logic** → Custom hooks for shared functionality  
- **Cleaner Code** → No classes, easier to read  

---

## Hooks of two types:

1. **Built‑in Hooks**  
   - `useEffect`  
   - `useState`  
   - `useContext`  
   - `useCallback`  

   - `useState` — Manage local state  
   - `useEffect` — Handle side effects/lifecycle  
   - `useContext` — Access global context  
   - `useCallback` — Optimize performance  

2. **Custom Hooks**  

   - `useApplication`  
     - Wrapper around `useContext(ApplicationContext)`  
     - Cleaner & reusable way to access app‑wide data (theme, applications, etc.)

   - `useDebounce`  
     - Delay user inputs — Prevents too many re‑renders while typing (search box, filters)

   - `useLocalStorage`  
     - Sync React state with localStorage — Data persists after page refresh  

---

## Hook flow in my app

```text
User Action (search / add job)
        ↓
useState updates value
        ↓
useEffect reacts to change
        ↓
Context updates global state
        ↓
UI re-renders
```

# Context Folder (ApplicationContext.jsx)

Here **CRUD = Create, Read, Update, Delete**  
These are the 4 basic operations you perform on data, which are performed in this file.

---

## 🧠 What is Application Context?

The **Application Context** is a global state management pattern using the Context API in React.  

It allows you to **share data across multiple components** without passing props manually at every level.

---

## 🎯 Why use Application Context?

Without context:

- You pass data through many components (prop drilling ❌)

With context:

- Any component can access shared data directly ✅

---

## ⚙️ Core Concepts

### 1. Context

A container for shared data.

```js
const ApplicationContext = React.createContext();
```

---

### 2. Provider

Wraps your app and provides data globally.

```js
<ApplicationContext.Provider value={{ theme }}>
  {children}
</ApplicationContext.Provider>
```

---

### 3. useContext Hook

Used to access context data inside components.

```js
const { theme } = useContext(ApplicationContext);
```

---

## 🔍 Example: ApplicationContext File

```js
import React, { createContext, useState } from 'react';

export const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  return (
    <ApplicationContext.Provider value={{ theme, setTheme }}>
      {children}
    </ApplicationContext.Provider>
  );
};
```

---

## 🔍 Using Context in Your App

```js
const { theme } = useContext(ApplicationContext);
```

```jsx
<div data-theme={theme}>
  App Content
</div>
```

---

## 🎯 What You Can Store in Context

- Theme (dark/light)  
- User authentication  
- Global settings  
- App‑wide data  

---

## ⚠️ Limitations

- Not ideal for very large state (use Redux/Zustand)  
- Re‑renders components when value changes  

---

## 🧠 Best Practices

- Keep context small and focused  
- Split multiple contexts if needed  
- Use custom hooks for cleaner usage  

```js
export const useAppContext = () => useContext(ApplicationContext);
```

---

## ❌ Common Confusion

It may seem like:

- `ApplicationContext` is the child  
- `App.jsx` is the parent  

👉 This is **incorrect**

---

## ✅ Correct Structure

```jsx
function App() {
  return (
    <ApplicationProvider>
      <AppContent />
    </ApplicationProvider>
  );
}
```

---

## 🧠 Actual Relationship

```txt
ApplicationProvider   (Parent)
│
└── AppContent        (Child)
```

---

## 🔍 Explanation of Each Part

### 1. ApplicationContext

```js
const ApplicationContext = createContext();
```

- Just a **data container**  
- Not a parent or child  

---

### 2. ApplicationProvider

```jsx
<ApplicationContext.Provider value={...}>
  {children}
</ApplicationContext.Provider>
```

- Acts as the **parent**  
- Provides data to all children  

---

### 3. Children

```jsx
<AppContent />
```

- Passed as `{children}`  
- Becomes the **child component**  

---

## 🧩 Final Component Tree

```txt
ApplicationProvider
│
└── AppContent
     ├── Sidebar
     ├── Routes
     └── Pages
```

---

## 🔑 Key Concept

- Context works based on **component tree position**  
- Any component **inside the Provider** can access context  
- File structure does **NOT** matter  

---

## ✅ Summary

- `ApplicationProvider` → Parent (provides data)  
- `AppContent` → Child (uses data)  
- `ApplicationContext` → Just a container  


# MonthlyBarChart (chart Folder)

## 📦 What this component does

Displays a **bar chart of job applications per month** for a selected year.

---

## 🧠 Key Features

* Shows **monthly application count**
* Allows **year selection (dropdown)**
* Updates chart dynamically based on selected year
* Fully **responsive UI**

---

## 🔧 Core Logic

some concepts like :
conditional 

### 1. Get Current & Max Year

```js
const currentYear = new Date().getFullYear();
```

👉 Determines default year

---

### 2. Extract Years from Data

```js
applications.map(a => new Date(a.appliedDate).getFullYear())
```

👉 Finds available years

---

### 3. Generate Monthly Data

```js
const monthlyData = MONTHS.map((name, i) => ({
  name,
  value: applications.filter(a => {
    const d = new Date(a.appliedDate);
    return d.getMonth() === i && d.getFullYear() === selectedYear;
  }).length,
}));
```

👉 Converts raw data → chart format

---

## 📊 Chart Rendering (Recharts)

* `BarChart` → main container
* `XAxis` → months
* `YAxis` → values
* `Bar` → application count
* `Tooltip` → hover info
* `ResponsiveContainer` → responsive layout

---

## 🎯 State Used

```js
const [selectedYear, setSelectedYear] = useState(currentYear);
const [isOpen, setIsOpen] = useState(false);
```

* `selectedYear` → controls data
* `isOpen` → dropdown toggle

---

## 🔁 Flow

```text
applications → filter by month/year → count → monthlyData → chart render
```

---

# ConfirmModal.jsx 

## 📦 What is this component?

`ConfirmModal` is a **reusable confirmation popup** used to:

👉 Ask the user before performing critical actions (e.g., delete)

---

## 🎯 Why it is used?

* Prevent accidental actions
* Improve user experience (UX)
* Provide clear confirmation flow

---

## ⚡ Key Features

* Controlled via props (`isOpen`)
* Smooth animations using **Framer Motion**
* Rendered outside main DOM using **React Portal**
* Reusable across the app

---

## 🧠 Core Concepts Used

| Concept               | Purpose                  |
| --------------------- | ------------------------ |
| Props                 | Control modal behavior   |
| Conditional Rendering | Show/hide modal          |
| createPortal          | Render outside root DOM  |
| Framer Motion         | Animations               |
| Event Handling        | Handle clicks            |
| stopPropagation       | Prevent unwanted closing |

---

## 🔧 Important Props

```js id="prv2mg"
{
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  danger
}
```

| Prop      | Purpose             |
| --------- | ------------------- |
| isOpen    | Controls visibility |
| onConfirm | Action on confirm   |
| onCancel  | Close modal         |
| danger    | Apply red styling   |

---

## 🌐 React Portal (VERY IMPORTANT)

```js id="ncs3q8"
const modalRoot = document.getElementById('modal-root');
return modalRoot ? createPortal(modalContent, modalRoot) : null;
```

### 🧠 What it does:

👉 Renders modal **outside main app DOM**

---

### 💡 Why use it?

* Avoid CSS conflicts
* Ensure modal appears above everything
* Better layering (z-index handling)

---

## 🎬 Framer Motion (Animation)

### AnimatePresence

```js id="h9ghj1"
<AnimatePresence>
  {isOpen && (...)}
</AnimatePresence>
```

👉 Enables exit animations

---

### motion.div

```js id="vqqqf9"
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
```

👉 Animated container

---

### Modal Animation

```js id="8qdpwv"
initial={{ opacity: 0, scale: 0.9, y: 20 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
```

👉 Smooth fade + zoom + slide effect

---

## 🖱 Event Handling

### Close on outside click

```js id="x4qvfh"
onClick={onCancel}
```

---

### Prevent inside click closing

```js id="d7nrbj"
onClick={e => e.stopPropagation()}
```

---

## 🎨 Conditional Styling

```js id="d4y8lc"
className={`modal-icon-wrap ${danger ? 'danger' : ''}`}
```

👉 Applies danger (red) style dynamically

---

## 🔁 Flow

```text id="tzzq9c"
User clicks delete
      ↓
isOpen = true
      ↓
Modal rendered via Portal
      ↓
Framer Motion animates entry
      ↓
User confirms/cancels
      ↓
Action executed
      ↓
Modal exits with animation
```

---

# ⏳ Debounce 

## 📦 What is Debounce?

Debounce is a technique used to **delay the execution of a function** until a certain time has passed since the last event.

---

## 🧠 Why is it used?

* Improve performance
* Reduce unnecessary function calls
* Prevent excessive API requests
* Enhance user experience

---

## 🔧 How it works

```text id="flowdb1"
User types → timer starts  
User types again → previous timer cleared  
User stops typing → function executes after delay  
```

---

## 📍 Example

Without debounce:

```text id="ex1"
Typing "Google" → 6 function calls ❌
```

With debounce:

```text id="ex2"
Typing "Google" → 1 function call ✅
```

---

## 🧩 Implementation (Custom Hook)

```js id="dbcode1"
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
```

---

## 🧠 Key Concepts Used

* `useState` → store debounced value
* `useEffect` → handle timing logic
* `setTimeout` → delay execution
* `clearTimeout` → cancel previous execution

---

## 📍 Usage in Project

```js id="dbuse1"
const debouncedSearchTerm = useDebounce(searchTerm, 500);
```

```js id="dbuse2"
useEffect(() => {
  onSearch(debouncedSearchTerm);
}, [debouncedSearchTerm]);
```

👉 Search runs only after user stops typing

---

## 🎯 When to use Debounce?

* Search inputs
* API calls
* Input validation
* Resize/scroll events

---


