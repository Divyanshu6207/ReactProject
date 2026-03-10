import React, { forwardRef, useImperativeHandle, useRef } from 'react';

/**
 * Demonstrates React.forwardRef and useImperativeHandle.
 * Allows a parent component to call custom methods (focus, clear) on this child.
 */
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  // Expose specific methods to the parent component via the forwarded ref
  useImperativeHandle(ref, () => ({
    focus: () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    },
    clear: () => {
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }));

  return (
    <input
      ref={inputRef}
      type="text"
      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all transition-colors"
      {...props}
    />
  );
});

CustomInput.displayName = 'CustomInput';

export default CustomInput;
