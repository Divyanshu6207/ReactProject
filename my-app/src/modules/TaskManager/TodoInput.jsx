import React, { useRef, useState, useEffect } from 'react';
import { useTodoDispatch } from './TodoContext';
import { Plus } from 'lucide-react';

export default function TodoInput() {
  const [text, setText] = useState('');
  const inputRef = useRef(null);
  const dispatch = useTodoDispatch();

  // Focus the input when component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch({ type: 'ADD_TODO', payload: text.trim() });
    setText('');
    
    // Maintain focus using useRef after submission
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 relative">
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="w-full pl-5 pr-14 py-4 text-lg bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all placeholder:text-slate-400 shadow-sm"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Add task"
      >
        <Plus className="w-6 h-6" />
      </button>
    </form>
  );
}
