import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { InputType, InputSize, FormFieldProps } from '../../types';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  type?: InputType;
  size?: InputSize;
  label?: string;
  error?: string;
  help?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showPasswordToggle?: boolean;
  required?: boolean;
  fullWidth?: boolean;
}

const inputSizes = {
  sm: 'py-2 px-3 text-sm',
  md: 'py-3 px-4 text-base',
  lg: 'py-4 px-5 text-lg',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  type = 'text',
  size = 'md',
  label,
  error,
  help,
  leftIcon,
  rightIcon,
  showPasswordToggle = false,
  required = false,
  fullWidth = false,
  className = '',
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;
  const sizeClass = inputSizes[size];
  const widthClass = fullWidth ? 'w-full' : '';
  const hasIcon = leftIcon || rightIcon || showPasswordToggle;
  const iconPadding = hasIcon ? (leftIcon ? 'pl-12' : 'pl-3') + ' ' + (rightIcon || showPasswordToggle ? 'pr-12' : 'pr-3') : 'px-3';

  const inputClasses = `
    ${sizeClass}
    ${widthClass}
    ${iconPadding}
    border border-gray-300 rounded-lg
    focus:ring-2 focus:ring-blue-500 focus:border-transparent
    transition-colors duration-200
    ${error ? 'border-red-500 focus:ring-red-500' : ''}
    ${className}
  `.trim();

  const containerClasses = `
    ${fullWidth ? 'w-full' : ''}
    ${hasIcon ? 'relative' : ''}
  `.trim();

  return (
    <div className={containerClasses}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
            {leftIcon}
          </div>
        )}
        
        <motion.input
          ref={ref}
          type={inputType}
          className={inputClasses}
          {...(props as any)}
        />
        
        {showPasswordToggle && type === 'password' && (
          <button
            type="button"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
        
        {rightIcon && !showPasswordToggle && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
            {rightIcon}
          </div>
        )}
      </div>
      
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mt-1 text-red-500 text-xs"
        >
          <AlertCircle className="w-3 h-3 mr-1" />
          {error}
        </motion.div>
      )}
      
      {help && !error && (
        <p className="mt-1 text-gray-500 text-xs">{help}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

// Form Field Wrapper
export const FormField: React.FC<FormFieldProps & { children: React.ReactNode }> = ({
  label,
  name,
  required = false,
  error,
  help,
  className = '',
  children,
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      {children}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center text-red-500 text-xs"
        >
          <AlertCircle className="w-3 h-3 mr-1" />
          {error}
        </motion.div>
      )}
      {help && !error && (
        <p className="text-gray-500 text-xs">{help}</p>
      )}
    </div>
  );
};