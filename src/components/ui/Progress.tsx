import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  animated?: boolean;
}

const Progress: React.FC<ProgressProps> = ({
  className,
  value = 0,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  animated = true,
  ...props
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  const variants = {
    default: 'bg-gray-200 dark:bg-gray-700',
    success: 'bg-green-200 dark:bg-green-900',
    warning: 'bg-yellow-200 dark:bg-yellow-900',
    error: 'bg-red-200 dark:bg-red-900',
  };

  const fillVariants = {
    default: 'bg-gradient-to-r from-purple-500 to-pink-500',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    error: 'bg-gradient-to-r from-red-500 to-pink-500',
  };

  return (
    <div className={cn('w-full', className)} {...(props as any)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Progress
          </span>
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      
      <div
        className={cn(
          'w-full rounded-full overflow-hidden',
          sizes[size],
          variants[variant]
        )}
      >
        <motion.div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            fillVariants[variant]
          )}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: animated ? 0.5 : 0, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export { Progress };
