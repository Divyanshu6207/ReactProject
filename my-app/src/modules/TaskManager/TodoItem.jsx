import React, { memo } from 'react';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

/**
 * React.memo prevents this component from re-rendering unless its props change.
 * This is an optimization technique.
 */
const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  console.log(`Rendering TodoItem: ${todo.text}`); // To demonstrate memoization in console

  return (
    <li className={`flex items-center justify-between p-3 mb-2 rounded-lg transition-all duration-300 ${todo.completed ? 'bg-green-50/50 opacity-70' : 'bg-white shadow-sm border border-slate-100 hover:shadow-md'}`}>
      <div 
        className="flex items-center gap-3 cursor-pointer flex-1"
        onClick={() => onToggle(todo.id)}
      >
        <button 
          className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-full"
          aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
        >
          {todo.completed ? (
            <CheckCircle2 className="w-6 h-6 text-green-500 transition-transform duration-300 transform scale-100" />
          ) : (
            <Circle className="w-6 h-6 text-slate-300 hover:text-blue-400 transition-colors" />
          )}
        </button>
        <span className={`text-lg transition-all duration-300 ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
        aria-label="Delete task"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </li>
  );
});

TodoItem.displayName = 'TodoItem';

export default TodoItem;
