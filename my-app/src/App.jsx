import React, { useState } from 'react';
import TaskManager from './modules/TaskManager';
import UserDashboard from './modules/UserDashboard';
import { Layers } from 'lucide-react';

function App() {
  const [activeModule, setActiveModule] = useState('taskManager'); // 'taskManager' or 'userDashboard'

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-400/20 rounded-full blur-[120px] pointer-events-none" />

      <header className="relative z-10 w-full bg-white/70 backdrop-blur-md border-b border-white/40 sticky top-0 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl text-white shadow-md">
              <Layers className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-800">
              React Concept Hub
            </h1>
          </div>
          
          <nav className="flex items-center gap-2 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/50 backdrop-blur-sm shadow-inner">
            <button
              onClick={() => setActiveModule('taskManager')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeModule === 'taskManager'
                  ? 'bg-white text-blue-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              Task Manager
            </button>
            <button
              onClick={() => setActiveModule('userDashboard')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeModule === 'userDashboard'
                  ? 'bg-white text-purple-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              User Dashboard
            </button>
          </nav>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 py-12">
        <div className="animate-in fade-in duration-500">
          {activeModule === 'taskManager' ? <TaskManager /> : <UserDashboard />}
        </div>
      </main>
      
      <footer className="relative z-10 py-6 text-center text-slate-400 text-sm">
        <p>Built to demonstrate Context, Reducers, Portals, Suspense, HOCs and more.</p>
      </footer>
    </div>
  );
}

export default App;
