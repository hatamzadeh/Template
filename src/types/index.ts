// Common Types
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// Button Types
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

// Input Types
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'search' | 'url' | 'date' | 'datetime-local' | 'time';
export type InputSize = 'sm' | 'md' | 'lg';

// Status Types
export type Status = 'success' | 'warning' | 'error' | 'info' | 'gray' | 'delivered' | 'pending' | 'shipped' | 'cancelled';

// Modal Types
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

// Table Types
export interface TableColumn<T = any> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  render?: (value: any, record: T) => React.ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  filterable?: boolean;
}

// Form Types
export interface FormFieldProps {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  help?: string;
  className?: string;
}

// Animation Types
export interface AnimationVariants {
  hidden: any;
  visible: any;
  exit?: any;
}

// Theme Types
export type Theme = 'light' | 'dark';

// Layout Types
export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ComponentType<any>;
  children?: NavItem[];
  badge?: string | number;
}

// API Types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Loading Types
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

// Search Types
export interface SearchParams {
  query?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

// Chart Types
export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
  }[];
}

// Notification Types
export interface Notification {
  id: string;
  type: Status;
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// User Types
export interface User extends BaseEntity {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
  isActive: boolean;
}

// Company Types
export interface Company extends BaseEntity {
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  isActive: boolean;
}

// Product Types
export interface Product extends BaseEntity {
  name: string;
  description?: string;
  price: number;
  category: string;
  image?: string;
  stock: number;
  isActive: boolean;
}

// Customer Types
export interface Customer extends BaseEntity {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  isActive: boolean;
}

// Receipt Types
export interface Receipt extends BaseEntity {
  customerId: string;
  customer?: Customer;
  items: ReceiptItem[];
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
}

export interface ReceiptItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
  total: number;
}

// Dashboard Types
export interface DashboardStats {
  totalCustomers: number;
  totalProducts: number;
  totalReceipts: number;
  totalRevenue: number;
  monthlyGrowth: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: 'customer' | 'product' | 'receipt' | 'user';
  action: 'created' | 'updated' | 'deleted';
  description: string;
  timestamp: string;
  user?: User;
}

// Filter Types
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'text' | 'number';
  options?: FilterOption[];
  placeholder?: string;
}

// Export Types
export type ExportFormat = 'csv' | 'excel' | 'pdf';
export interface ExportConfig {
  format: ExportFormat;
  filename: string;
  data: any[];
  columns: TableColumn[];
}
