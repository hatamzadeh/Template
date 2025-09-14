import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultActiveTab?: string;
  className?: string;
  variant?: 'default' | 'pills' | 'underline';
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveTab,
  className = '',
  variant = 'default',
}) => {
  const [activeTab, setActiveTab] = useState(
    defaultActiveTab || items[0]?.id || ''
  );

  const activeTabContent = items.find(item => item.id === activeTab)?.content;

  const variantClasses = {
    default: {
      container: 'border-b border-gray-200 dark:border-gray-700',
      tab: 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300',
      activeTab: 'border-blue-500 text-blue-600 dark:text-blue-400',
    },
    pills: {
      container: 'bg-gray-100 dark:bg-gray-800 rounded-lg p-1',
      tab: 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300',
      activeTab: 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm',
    },
    underline: {
      container: 'border-b border-gray-200 dark:border-gray-700',
      tab: 'text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300',
      activeTab: 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400',
    },
  };

  const currentVariant = variantClasses[variant];

  return (
    <div className={className}>
      <div className={currentVariant.container}>
        <nav className="flex space-x-8 space-x-reverse" aria-label="Tabs">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => !item.disabled && setActiveTab(item.id)}
              disabled={item.disabled}
              className={`
                px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200
                ${currentVariant.tab}
                ${activeTab === item.id ? currentVariant.activeTab : ''}
                ${item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        className="mt-4"
      >
        {activeTabContent}
      </motion.div>
    </div>
  );
};
