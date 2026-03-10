import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

// Create a Context for the Todo state
const TodoContext = createContext();

// Create a Context for the Dispatch function to avoid re-rendering consumers that only need to dispatch actions
const TodoDispatchContext = createContext();

// Reducer function for managing complex state logic
function todoReducer(state, action) {
  switch (action.type) {
    case 'SET_TODOS':
      return action.payload;
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

export function TodoProvider({ children }) {
  // Read initial state from localStorage using our custom hook
  const [storedTodos, setStoredTodos] = useLocalStorage('react-demo-todos', []);
  
  // Initialize useReducer with the storedTodos
  const [todos, dispatch] = useReducer(todoReducer, storedTodos);

  // Sync state changes back to localStorage whenever `todos` changes
  useEffect(() => {
    setStoredTodos(todos);
  }, [todos, setStoredTodos]);

  return (
    <TodoContext.Provider value={todos}>
      <TodoDispatchContext.Provider value={dispatch}>
        {children}
      </TodoDispatchContext.Provider>
    </TodoContext.Provider>
  );
}

// Custom hooks to easily consume the contexts
export function useTodos() {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

export function useTodoDispatch() {
  const context = useContext(TodoDispatchContext);
  if (context === undefined) {
    throw new Error('useTodoDispatch must be used within a TodoProvider');
  }
  return context;
}
