import React from 'react';

export default function Button({ children, variant = 'primary', ...props }) {
  const base =
    'px-6 py-2 rounded transition font-semibold focus:outline-none';
  const variants = {
    primary: 'bg-white text-blue-900 border border-blue-900 hover:bg-blue-100',
    secondary: 'bg-primary text-white hover:bg-secondary',
  };
  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}