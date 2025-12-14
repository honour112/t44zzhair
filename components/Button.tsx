import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200";
  
  const variants = {
    primary: "border-transparent text-brand-green bg-brand-gold hover:bg-yellow-400 focus:ring-yellow-500",
    secondary: "border-transparent text-white bg-brand-green hover:bg-emerald-900 focus:ring-emerald-500",
    outline: "border-brand-green text-brand-green bg-transparent hover:bg-brand-green hover:text-white focus:ring-emerald-500",
    ghost: "border-transparent text-brand-green hover:bg-emerald-50 focus:ring-emerald-500 shadow-none"
  };

  const widthStyles = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;