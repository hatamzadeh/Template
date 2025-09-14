import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, Circle } from 'lucide-react';
import { Status } from '../../types';

export interface StatusBadgeProps {
  status: Status;
  text?: string;
  children?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

const statusConfig = {
  success: {
    icon: CheckCircle,
    classes: 'status-success',
    defaultText: 'موفق',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'status-warning',
    defaultText: 'هشدار',
  },
  error: {
    icon: XCircle,
    classes: 'status-error',
    defaultText: 'خطا',
  },
  info: {
    icon: Info,
    classes: 'status-info',
    defaultText: 'اطلاعات',
  },
  gray: {
    icon: Circle,
    classes: 'status-gray',
    defaultText: 'نامشخص',
  },
  delivered: {
    icon: CheckCircle,
    classes: 'status-success',
    defaultText: 'تحویل شده',
  },
  pending: {
    icon: AlertTriangle,
    classes: 'status-warning',
    defaultText: 'در انتظار',
  },
  shipped: {
    icon: Info,
    classes: 'status-info',
    defaultText: 'ارسال شده',
  },
  cancelled: {
    icon: XCircle,
    classes: 'status-error',
    defaultText: 'لغو شده',
  },
};

const sizeConfig = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-2.5 py-0.5',
  lg: 'text-base px-3 py-1',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  text,
  children,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const config = statusConfig[status];
  const Icon = config.icon;
  const displayText = children || text || config.defaultText;
  const sizeClass = sizeConfig[size];
  const iconSize = size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-5 h-5';

  return (
    <span className={`status-badge ${config.classes} ${sizeClass} ${className}`}>
      {showIcon && <Icon className={`${iconSize} mr-1`} />}
      {displayText}
    </span>
  );
};

// Status Indicator Component (just the icon)
export interface StatusIndicatorProps {
  status: Status;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  className = '',
}) => {
  const config = statusConfig[status];
  const Icon = config.icon;
  const iconSize = size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-5 h-5';
  
  const colorClasses = {
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
    info: 'text-blue-600',
    gray: 'text-gray-400',
    delivered: 'text-green-600',
    pending: 'text-yellow-600',
    shipped: 'text-blue-600',
    cancelled: 'text-red-600',
  };

  return (
    <Icon className={`${iconSize} ${colorClasses[status]} ${className}`} />
  );
};
