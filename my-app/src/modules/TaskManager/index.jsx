import React from 'react';
import { TodoProvider } from './TodoContext';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import { LayoutList } from 'lucide-react';

export default function TaskManager() {
  return (
    <TodoProvider>
      <div className="max-w-xl mx-auto mt-10 p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <LayoutList className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Task Manager
            </h2>
            <p className="text-slate-500 mt-1">
              Demonstrating Hooks, Context & Memoization
            </p>
          </div>
        </div>
        
        <TodoInput />
        <TodoList />
      </div>
    </TodoProvider>
  );
}
