import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

/**
 * A Modal component demonstrating React Portals.
 * Portals provide a first-class way to render children into a DOM node 
 * that exists outside the DOM hierarchy of the parent component.
 */
export default function Modal({ isOpen, onClose, children }) {
  const modalRoot = useRef(document.getElementById('modal-root'));

  // Ensure there's a modal root in the body
  useEffect(() => {
    if (!document.getElementById('modal-root')) {
      const div = document.createElement('div');
      div.id = 'modal-root';
      document.body.appendChild(div);
      modalRoot.current = div;
    }
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !modalRoot.current) return null;

  // Render the modal overlay and content using Portals
  return ReactDOM.createPortal(
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-red-500 hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>
        {children}
      </div>
    </div>,
    modalRoot.current
  );
}
