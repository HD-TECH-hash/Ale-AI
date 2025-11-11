
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variantClasses = {
  primary: "bg-primary-600 text-white hover:bg-primary-700",
  secondary: "bg-primary-100 text-primary-800 hover:bg-primary-200",
  outline: "border border-primary-200 bg-transparent hover:bg-primary-100 text-primary-800"
};

const sizeClasses = "px-4 py-2";

export const Button: React.FC<ButtonProps> = ({ children, className = '', variant = 'primary', ...props }) => {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};
