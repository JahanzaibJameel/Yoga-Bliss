import React from 'react';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', color = 'primary' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const colors = {
    primary: 'text-primary',
    white: 'text-white',
  };

  return (
    <div className="flex items-center justify-center">
      <span
        className={cn(sizes[size], colors[color])}
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v16h1.4a1 1 0 00.6.6v.8a1 1 0 00.6.6h6.8a1 1 0 00.6-.6v-.8a1 1 0 00-.6-.6H4z"
          />
        </svg>
      </span>
    </div>
  );
};

export { LoadingSpinner };