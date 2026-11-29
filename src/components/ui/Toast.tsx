import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { Info, CheckCircle, AlertCircle, AlertTriangle, X } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({
  id,
  title,
  description,
  variant = 'default',
  duration = 5000,
  onClose,
}) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const variants = {
    default: 'bg-white dark:bg-gray-800 text-fg dark:text-fg-muted border border-border rounded-xl p-4 shadow-sm',
    success: 'bg-green-100 dark:bg-green-900/20 text-green-900 dark:text-green-200 border border-green-200 dark:border-green-800 rounded-xl p-4 shadow-sm',
    error: 'bg-red-100 dark:bg-red-900/20 text-red-900 dark:text-red-100 border border-red-200 dark:border-red-800 rounded-xl p-4 shadow-sm',
    warning: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-100 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 shadow-sm',
    info: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800 rounded-xl p-4 shadow-sm',
  };

  const icons = {
    default: Info,
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const Icon = icons[variant];

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl p-4 shadow-sm',
        variants[variant]
      )}
    >
      <span className="w-5 h-5 flex-shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm">{title}</h4>
        {description && (
          <p className="text-sm opacity-80 mt-1">{description}</p>
        )}
      </div>

      <button
        onClick={() => onClose(id)}
        className="flex-shrink-0 rounded-lg hover:bg-primary/10 transition-colors p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export { Toast };