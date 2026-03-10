# React Concepts Demonstration

This repository contains two main modules that collectively demonstrate the core and advanced concepts of React building blocks. 

## Module 1: Task Manager (`src/modules/TaskManager`)
This module focuses on state management, hooks, and performance optimization.

### Concepts Covered
1. **`useState` & `useEffect`**: Displayed inside `src/hooks/useLocalStorage.js` to persist the task data automatically when the user leaves or reloads the page.
2. **`createContext` & `useContext`**: Used in `TodoContext.jsx` to avoid prop drilling. State and dispatch functions are provided globally to child components.
3. **`useReducer`**: Also in `TodoContext.jsx`. Handles complex state mutations like adding, toggling, and deleting tasks cleanly instead of multiple `useState` calls.
4. **`useMemo`**: Used in `TodoList.jsx` to cache the filtered list of todos (All vs Active vs Completed). It avoids recalculating the list on every render unless the filter or todos list changes.
5. **`useCallback`**: Used in `TodoList.jsx` to memoize the `handleToggle` and `handleDelete` functions, ensuring they maintain the same reference between renders.
6. **`React.memo`**: Used in `TodoItem.jsx` alongside `useCallback` functions from the parent so that an individual item does not re-render unless its specific properties change.
7. **`useRef`**: Used in `TodoInput.jsx` to automatically focus the text input when the component mounts and after a new task is added.

## Module 2: User Dashboard (`src/modules/UserDashboard`)
This module focuses on advanced component composition, asynchronous rendering, and handling edge cases.

### Concepts Covered
1. **Error Boundaries**: Implemented in `ErrorBoundary.jsx`. A Class Component that uses `getDerivedStateFromError` and `componentDidCatch` to gracefully handle runtime errors in the component tree without crashing the whole app.
2. **`React.lazy` & `Suspense`**: Used in `index.jsx` and `UserProfile.jsx` to lazily load the user profile component. A fallback UI (skeleton loader) is displayed while the component "loads" or fetches dependencies.
3. **React Portals (`ReactDOM.createPortal`)**: Displayed in `Modal.jsx`. This component mounts perfectly positioned overlay content outside of its parent DOM hierarchy (attached directly to `document.body`), avoiding CSS `z-index` and `overflow: hidden` issues.
4. **`forwardRef` & `useImperativeHandle`**: Implemented inside `CustomInput.jsx`. This setup allows the parent component (`index.jsx`) to directly trigger imperatively defined methods like `.focus()` or `.clear()` inside the child component.
5. **Higher-Order Components (HOC)**: Implemented in `src/hoc/withLogger.jsx`. A classic design pattern used to wrap the `Dashboard` component to inject cross-cutting behavior (in this case, logging component lifecycle events to the console).

## Setup & Running 
1. `npm install`
2. `npm run dev` to start the local Vite server.
