import React, { useState, Suspense, useRef } from 'react';
import ErrorBoundary from './ErrorBoundary';
import Modal from './Modal';
import CustomInput from './CustomInput';
import { withLogger } from '../../hoc/withLogger';
import { LayoutDashboard, LogOut, Settings } from 'lucide-react';

// Lazy load the UserProfile component
const UserProfile = React.lazy(() => import('./UserProfile'));

function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const customInputRef = useRef(null);

  const handleClearFocus = () => {
    if (customInputRef.current) {
      customInputRef.current.clear();
      customInputRef.current.focus();
    }
  };

  const throwError = () => {
    window.throwSimulatedError = true;
    setIsModalOpen(false); // Quick hack to trigger re-render and error boundary
    setTimeout(() => {
      setIsModalOpen(true);
      window.throwSimulatedError = false;
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
            <LayoutDashboard className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
              User Dashboard
            </h2>
            <p className="text-slate-500 mt-1">
              Suspense, Portals, Refs & Error Boundaries
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="p-3 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
            <Settings className="w-6 h-6" />
          </button>
          <button className="p-3 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Lazy Loaded Component & Error Boundary */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-700">Profile Loading</h3>
          <ErrorBoundary>
            <Suspense fallback={
              <div className="animate-pulse flex space-x-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="rounded-full bg-slate-200 h-16 w-16"></div>
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            }>
              {/* Force an error condition to demonstrate Error Boundary if requested */}
              {isModalOpen && window.throwSimulatedError ? (
                (() => { throw new Error("Simulated rendering error!") })()
              ) : (
                <UserProfile />
              )}
            </Suspense>
          </ErrorBoundary>

          <button 
            onClick={throwError}
            className="w-full py-3 px-4 bg-red-50 text-red-600 border border-red-200 font-medium rounded-xl hover:bg-red-100 transition-colors focus:ring-2 focus:ring-red-500 focus:outline-none"
          >
            Simulate Rendering Error
          </button>
        </div>

        {/* Right Column: Portal Modal & useImperativeHandle */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-700">Interactive Elements</h3>
          
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
            <p className="text-slate-600">Demonstrating React Portals which mount component outside the DOM tree.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full py-3 px-4 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm shadow-indigo-200"
            >
              Open Portal Modal
            </button>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <p className="text-slate-600 text-sm">Testing <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600">useImperativeHandle</code> from parent:</p>
            <CustomInput ref={customInputRef} placeholder="Type something here..." />
            <button 
              onClick={handleClearFocus}
              className="w-full py-2 px-4 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors focus:ring-2 focus:ring-slate-400 focus:outline-none"
            >
              Clear & Focus Output
            </button>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">React Portal Modal</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          I am magically rendered into a div with the id of <code>modal-root</code> appended directly to the document body! This avoids z-index and CSS stacking context issues with parents.
        </p>
        <div className="flex justify-end">
          <button 
            onClick={() => setIsModalOpen(false)}
            className="py-2 px-6 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-700 transition-colors focus:ring-2 focus:ring-slate-500 focus:outline-none"
          >
            Awesome!
          </button>
        </div>
      </Modal>
    </div>
  );
}

// Wrap the UserDashboard in the withLogger HOC to demonstrate composition
export default withLogger(Dashboard);
