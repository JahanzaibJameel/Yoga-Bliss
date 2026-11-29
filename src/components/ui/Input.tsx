import React from 'react';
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
  const baseStyles = 'input-field';

  const variants = {
    default: 'border-gray-300 focus:border-primary focus:ring-primary bg-white dark:bg-gray-800',
    ghost: 'border-transparent focus:border-primary focus:ring-primary bg-gray-50',
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium fg-muted mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fg-muted">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            baseStyles,
            variants[variant],
            icon && 'pl-10',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className
          )}
          {...(props as any)}
        />
        {error && (
          <p
            className="text-red-600 text-sm mt-1"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
});

Input.displayName = 'Input';

export { Input };