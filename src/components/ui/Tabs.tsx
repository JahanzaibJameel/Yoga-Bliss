'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TabsProps {
  tabs: Array<{
    id: string;
    label: string;
    content: React.ReactNode;
    disabled?: boolean;
  }>;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-sm px-3 py-2',
    md: 'text-base px-4 py-3',
    lg: 'text-lg px-6 py-4',
  };

  const variantClasses = {
    default: {
      container: 'border-b border-gray-200 dark:border-gray-700',
      tab: 'border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600',
      active: 'border-purple-500 text-purple-600 dark:text-purple-400',
    },
    pills: {
      container: 'bg-gray-100 dark:bg-gray-800 rounded-lg p-1',
      tab: 'rounded-md hover:bg-gray-200 dark:hover:bg-gray-700',
      active: 'bg-white dark:bg-gray-900 text-purple-600 dark:text-purple-400 shadow-sm',
    },
    underline: {
      container: 'border-b border-gray-200 dark:border-gray-700',
      tab: 'border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600',
      active: 'border-purple-500 text-purple-600 dark:text-purple-400',
    },
  };

  const currentVariant = variantClasses[variant];

  return (
    <div className={className}>
      {/* Tab Headers */}
      <div className={`flex ${currentVariant.container}`}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={`
              ${sizeClasses[size]}
              ${currentVariant.tab}
              ${activeTab === tab.id ? currentVariant.active : 'text-gray-600 dark:text-gray-400'}
              ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer transition-all duration-200'}
              ${variant === 'default' || variant === 'underline' ? 'mr-8' : 'flex-1'}
              font-medium
              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
              relative
            `}
          >
            {tab.label}
            
            {/* Active indicator for pills variant */}
            {variant === 'pills' && activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white dark:bg-gray-900 rounded-md shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={activeTab === tab.id ? 'block' : 'hidden'}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {tab.content}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { Tabs };
export type { TabsProps };
