
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative px-7 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-indigo-600 shadow-[0_4px_20px_-5px_rgba(79,70,229,0.3)] hover:shadow-[0_8px_25px_-5px_rgba(79,70,229,0.4)]",
    secondary: "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm hover:border-slate-300",
    outline: "bg-transparent border-2 border-indigo-100 text-indigo-600 hover:border-indigo-600 hover:bg-indigo-50",
    ghost: "bg-slate-100/50 text-slate-600 hover:bg-slate-200/50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-inherit rounded-2xl">
          <i className="fas fa-spinner fa-spin opacity-80"></i>
        </div>
      )}
      <span className={isLoading ? 'opacity-0' : ''}>{children}</span>
    </button>
  );
};
