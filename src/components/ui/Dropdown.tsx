import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownItem {
  id: string;
  label: string;
  value?: any;
  disabled?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface DropdownProps {
  items: DropdownItem[];
  value?: string;
  placeholder?: string;
  onSelect?: (item: DropdownItem) => void;
  className?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Dropdown: React.FC<DropdownProps> = ({
  items,
  value,
  placeholder = 'انتخاب کنید...',
  onSelect,
  className = '',
  disabled = false,
  size = 'md',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<DropdownItem | null>(
    items.find(item => item.id === value) || null
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: DropdownItem) => {
    if (item.disabled) return;
    
    setSelectedItem(item);
    setIsOpen(false);
    onSelect?.(item);
    item.onClick?.();
  };

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full flex items-center justify-between bg-white dark:bg-gray-800 
          border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm
          hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 
          focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200
          ${sizeClasses[size]}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        <div className="flex items-center space-x-2 space-x-reverse">
          {selectedItem?.icon}
          <span className="text-right truncate">
            {selectedItem?.label || placeholder}
          </span>
        </div>
        <ChevronDown 
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                disabled={item.disabled}
                className={`
                  w-full flex items-center justify-between px-4 py-2 text-right
                  hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150
                  ${selectedItem?.id === item.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
                  ${item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  ${sizeClasses[size]}
                `}
              >
                <div className="flex items-center space-x-2 space-x-reverse">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </div>
                {selectedItem?.id === item.id && (
                  <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
