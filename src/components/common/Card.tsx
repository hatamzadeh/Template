import React from 'react';
import { motion } from 'framer-motion';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'elevated' | 'outlined' | 'gradient';
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" }
  },
  hover: { 
    y: -5, 
    scale: 1.02,
    transition: { duration: 0.2 }
  }
};

const cardVariantsClasses = {
  default: 'card',
  elevated: 'card shadow-lg hover:shadow-xl transition-shadow duration-200',
  outlined: 'card border-2 border-gray-200 dark:border-gray-600',
  gradient: 'card bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  clickable = false,
  onClick,
  variant = 'default',
}) => {
  const baseClasses = cardVariantsClasses[variant];
  const interactiveClasses = clickable ? 'cursor-pointer' : '';
  const hoverClasses = hover ? 'hover:shadow-md transition-all duration-200' : '';
  
  const cardClasses = `${baseClasses} ${interactiveClasses} ${hoverClasses} ${className}`.trim();

  const CardComponent = clickable ? motion.div : 'div';
  const cardProps = clickable ? {
    variants: cardVariants as any,
    initial: "hidden",
    whileInView: "visible",
    whileHover: hover ? "hover" : undefined,
    onClick,
  } : {};

  return (
    <CardComponent className={cardClasses} {...cardProps}>
      {children}
    </CardComponent>
  );
};

// Card Header Component
export interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
}) => (
  <div className={`card-header ${className}`}>
    {children}
  </div>
);

// Card Body Component
export interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({
  children,
  className = '',
}) => (
  <div className={`card-body ${className}`}>
    {children}
  </div>
);

// Card Footer Component
export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
}) => (
  <div className={`card-footer ${className}`}>
    {children}
  </div>
);

// Card Title Component
export interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const CardTitle: React.FC<CardTitleProps> = ({
  children,
  className = '',
  as: Component = 'h3',
}) => (
  <Component className={`text-lg font-semibold text-gray-900 dark:text-white ${className}`}>
    {children}
  </Component>
);

// Card Description Component
export interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription: React.FC<CardDescriptionProps> = ({
  children,
  className = '',
}) => (
  <p className={`text-gray-600 dark:text-gray-300 ${className}`}>
    {children}
  </p>
);

// Stats Card Component
export interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: React.ReactNode;
  className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon,
  className = '',
}) => (
  <Card className={`p-6 ${className}`}>
    <div className="flex items-center justify-between">
      <div className="text-right">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
          {title}
        </p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </p>
        {change && (
          <p className={`text-sm ${
            change.type === 'increase' ? 'text-green-600' : 'text-red-600'
          }`}>
            {change.type === 'increase' ? '↗' : '↘'} {Math.abs(change.value)}%
          </p>
        )}
      </div>
      {icon && (
        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
          {icon}
        </div>
      )}
    </div>
  </Card>
);