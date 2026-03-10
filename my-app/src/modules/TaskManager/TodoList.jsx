import React, { useState, useMemo, useCallback } from 'react';
import { useTodos, useTodoDispatch } from './TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
  const todos = useTodos();
  const dispatch = useTodoDispatch();
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // useMemo ensures we only recalculate the filtered list when `todos` or `filter` changes
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, filter]);

  // useCallback memoizes these functions so that child `TodoItem`s (which use React.memo)
  // don't unnecessarily re-render on every parent render
  const handleToggle = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, [dispatch]);

  const handleDelete = useCallback((id) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  }, [dispatch]);

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-lg">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 capitalize ${
              filter === f 
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            {f} ({
              f === 'all' ? todos.length : 
              f === 'active' ? todos.filter(t => !t.completed).length : 
              todos.filter(t => t.completed).length
            })
          </button>
        ))}
      </div>

      <ul className="space-y-1 min-h-[200px]">
        {filteredTodos.length === 0 ? (
          <li className="text-center text-slate-400 py-10 italic">
            No {filter !== 'all' ? filter : ''} tasks found.
          </li>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </ul>
    </div>
  );
}
