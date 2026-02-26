import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'ghost';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, variant = 'default', ...props }, ref
) => {
  const baseStyles = 'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-offset-2 transition-all duration-200 outline-none';
  
  const variants = {
    default: 'border-gray-300 focus:border-purple-500 focus:ring-purple-500 bg-white',
    ghost: 'border-transparent focus:border-purple-500 focus:ring-purple-500 bg-gray-50',
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <motion.input
          whileFocus={{ scale: 1.02 }}
          className={cn(
            baseStyles,
            variants[variant],
            icon && 'pl-10',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className
          )}
          ref={ref}
          {...(props as any)}
        />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-600 text-sm mt-1"
          >
            {error}
          </motion.p>
        )}
      </div>
    </div>
  );
});

Input.displayName = 'Input';

export { Input };
