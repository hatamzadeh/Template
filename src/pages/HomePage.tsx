import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Package, 
  FileText, 
  TrendingUp, 
  ArrowRight,
  CheckCircle,
  Star,
  Zap
} from 'lucide-react';
import { Card, StatsCard, Button } from '../components/common';
import { StatusBadge } from '../components/ui';

const stats = [
  {
    title: 'کل کاربران',
    value: '1,234',
    change: { value: 12, type: 'increase' as const },
    icon: <Users className="w-6 h-6 text-blue-600" />,
  },
  {
    title: 'محصولات',
    value: '567',
    change: { value: 8, type: 'increase' as const },
    icon: <Package className="w-6 h-6 text-green-600" />,
  },
  {
    title: 'سفارشات',
    value: '89',
    change: { value: 5, type: 'decrease' as const },
    icon: <FileText className="w-6 h-6 text-purple-600" />,
  },
  {
    title: 'درآمد',
    value: '12.5M',
    change: { value: 15, type: 'increase' as const },
    icon: <TrendingUp className="w-6 h-6 text-orange-600" />,
  },
];

const features = [
  {
    title: 'طراحی مدرن',
    description: 'رابط کاربری زیبا و مدرن با استفاده از آخرین تکنولوژی‌ها',
    icon: <Star className="w-8 h-8 text-yellow-500" />,
    color: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'عملکرد بالا',
    description: 'سرعت و عملکرد فوق‌العاده برای تجربه کاربری بهتر',
    icon: <Zap className="w-8 h-8 text-blue-500" />,
    color: 'from-blue-400 to-cyan-500',
  },
  {
    title: 'امنیت کامل',
    description: 'حفاظت کامل از داده‌ها و اطلاعات کاربران',
    icon: <CheckCircle className="w-8 h-8 text-green-500" />,
    color: 'from-green-400 to-emerald-500',
  },
];

const recentActivities = [
  { id: 1, action: 'کاربر جدید ثبت شد', time: '2 دقیقه پیش', status: 'success' as const },
  { id: 2, action: 'محصول جدید اضافه شد', time: '15 دقیقه پیش', status: 'info' as const },
  { id: 3, action: 'سفارش پردازش شد', time: '1 ساعت پیش', status: 'success' as const },
  { id: 4, action: 'خطا در سیستم', time: '2 ساعت پیش', status: 'error' as const },
];

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-6" dir="rtl">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-4 text-right">
          خوش آمدید به سامانه خودکار
        </h1>
        <p className="text-blue-100 text-lg mb-6 text-right">
          مدیریت کامل کسب‌وکار خود را با ابزارهای پیشرفته و مدرن
        </p>
        <Button
          variant="secondary"
          size="lg"
          rightIcon={<ArrowRight className="w-5 h-5" />}
        >
          شروع کنید
        </Button>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Features and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Features */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              ویژگی‌های کلیدی
            </h3>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4 space-x-reverse"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${feature.color} text-white`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent Activities */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              فعالیت‌های اخیر
            </h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <StatusBadge status={activity.status} size="sm" />
                    <span className="text-sm text-gray-900 dark:text-white">
                      {activity.action}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            اقدامات سریع
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="primary" className="h-20 flex-col">
              <Users className="w-6 h-6 mb-2" />
              مدیریت کاربران
            </Button>
            <Button variant="secondary" className="h-20 flex-col">
              <Package className="w-6 h-6 mb-2" />
              مدیریت محصولات
            </Button>
            <Button variant="success" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              سفارشات جدید
            </Button>
            <Button variant="ghost" className="h-20 flex-col">
              <TrendingUp className="w-6 h-6 mb-2" />
              گزارشات
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
