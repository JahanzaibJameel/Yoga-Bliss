import React from 'react';
import { clsx, type ClassValue } from 'clsx';

function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glass';
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', hover = true, children, ...props }, ref
) => {
  const baseStyles = 'rounded-xl transition-colors';

  const variants = {
    default: 'bg-card shadow-sm border border-border',
    elevated: 'bg-card shadow-md hover:shadow-lg transition-shadow',
    glass: 'bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg',
  };

  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      ref={ref}
      className={cn(
        baseStyles,
        variants[variant],
        paddings[padding],
        hover && 'group',
        className
      )}
      {...(props as any)}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export { Card };