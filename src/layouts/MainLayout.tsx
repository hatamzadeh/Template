import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, 
  X, 
  Home, 
  LogOut, 
  Sun, 
  Moon,
  ChevronLeft,
  FileText,
  BarChart3
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from '../components/common';

interface MainLayoutProps {
  children: React.ReactNode;
}

const navigationItems = [
  { id: 'home', label: 'خانه', href: '/', icon: Home },
  { id: 'dashboard', label: 'داشبورد', href: '/dashboard', icon: BarChart3 },
  { id: 'tables', label: 'جداول', href: '/tables', icon: FileText },
  { id: 'charts', label: 'نمودارها', href: '/charts', icon: BarChart3 },
  { id: 'forms', label: 'فرم‌ها', href: '/forms', icon: FileText },
  { id: 'examples', label: 'نمونه کامپوننت‌ها', href: '/examples', icon: FileText },
];

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Desktop Layout Container */}
      <div className="lg:flex lg:min-h-screen">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{
            x: sidebarOpen ? 0 : '100%',
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="fixed inset-y-0 right-0 z-50 w-72 bg-white dark:bg-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 sidebar-desktop"
        >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">س</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              سامانه خودکار
            </h1>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                whileHover={{ x: -5 }}
                className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
              >
                <Icon className="w-5 h-5 ml-3" />
                <span className="flex-1">{item.label}</span>
                <ChevronLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">ا</span>
              </div>
              <div className="flex-1 text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">کاربر مدیر</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">admin@example.com</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="p-2"
                title="تغییر تم"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="p-2"
                title="خروج"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.aside>

        {/* Main Content */}
        <div className="flex-1 lg:mr-0 main-content">
        {/* Top Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center space-x-4 space-x-reverse">
              <button
                onClick={toggleSidebar}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white text-right">
                داشبورد
              </h2>
            </div>
            
            <div className="flex items-center space-x-3 space-x-reverse">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="p-2"
                title="تغییر تم"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="p-2"
                title="خروج"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

          {/* Page Content */}
          <main className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};
