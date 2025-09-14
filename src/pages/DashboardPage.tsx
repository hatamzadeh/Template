import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Eye, 
  Download,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { Card, Button } from '../components/common';
import { 
  Chart, 
  Progress, 
  Alert, 
  Tabs, 
  Dropdown,
  StatusBadge 
} from '../components/ui';

const DashboardPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Sample data
  const stats = [
    {
      title: 'کل فروش',
      value: '۱۲,۳۴۵,۶۷۸',
      change: { value: 12.5, type: 'increase' as const },
      icon: <DollarSign className="w-6 h-6 text-green-600" />,
      color: 'green'
    },
    {
      title: 'مشتریان جدید',
      value: '۱,۲۳۴',
      change: { value: 8.2, type: 'increase' as const },
      icon: <Users className="w-6 h-6 text-blue-600" />,
      color: 'blue'
    },
    {
      title: 'سفارشات',
      value: '۵۶۷',
      change: { value: 3.1, type: 'decrease' as const },
      icon: <ShoppingCart className="w-6 h-6 text-purple-600" />,
      color: 'purple'
    },
    {
      title: 'بازدید',
      value: '۸۹,۱۲۳',
      change: { value: 15.7, type: 'increase' as const },
      icon: <Eye className="w-6 h-6 text-orange-600" />,
      color: 'orange'
    }
  ];

  const chartData = [
    { label: 'فروردین', value: 4000 },
    { label: 'اردیبهشت', value: 3000 },
    { label: 'خرداد', value: 2000 },
    { label: 'تیر', value: 2780 },
    { label: 'مرداد', value: 1890 },
    { label: 'شهریور', value: 2390 },
    { label: 'مهر', value: 3490 }
  ];

  const recentOrders = [
    { id: 1, customer: 'احمد محمدی', product: 'لپ‌تاپ اپل', amount: '۲۵,۰۰۰,۰۰۰', status: 'delivered' as const, date: '۱۴۰۳/۰۱/۱۵' },
    { id: 2, customer: 'فاطمه احمدی', product: 'گوشی سامسونگ', amount: '۸,۵۰۰,۰۰۰', status: 'pending' as const, date: '۱۴۰۳/۰۱/۱۴' },
    { id: 3, customer: 'علی رضایی', product: 'تبلت آیپد', amount: '۱۲,۰۰۰,۰۰۰', status: 'shipped' as const, date: '۱۴۰۳/۰۱/۱۳' },
    { id: 4, customer: 'مریم کریمی', product: 'هدفون سونی', amount: '۱,۲۰۰,۰۰۰', status: 'delivered' as const, date: '۱۴۰۳/۰۱/۱۲' },
    { id: 5, customer: 'حسن نوری', product: 'موس گیمینگ', amount: '۸۰۰,۰۰۰', status: 'cancelled' as const, date: '۱۴۰۳/۰۱/۱۱' }
  ];

  const topProducts = [
    { name: 'لپ‌تاپ اپل MacBook Pro', sales: 45, revenue: '۱۲۵,۰۰۰,۰۰۰' },
    { name: 'گوشی آیفون ۱۵', sales: 38, revenue: '۹۸,۰۰۰,۰۰۰' },
    { name: 'تبلت آیپد Pro', sales: 32, revenue: '۷۶,۰۰۰,۰۰۰' },
    { name: 'هدفون AirPods Pro', sales: 28, revenue: '۴۵,۰۰۰,۰۰۰' },
    { name: 'ساعت اپل Watch', sales: 22, revenue: '۳۲,۰۰۰,۰۰۰' }
  ];

  const notifications = [
    { id: 1, title: 'سفارش جدید', message: 'سفارش جدید از احمد محمدی دریافت شد', time: '۵ دقیقه پیش', type: 'info' as const },
    { id: 2, title: 'پرداخت موفق', message: 'پرداخت سفارش #۱۲۳۴ با موفقیت انجام شد', time: '۱۵ دقیقه پیش', type: 'success' as const },
    { id: 3, title: 'هشدار موجودی', message: 'موجودی محصول لپ‌تاپ اپل به پایان رسید', time: '۱ ساعت پیش', type: 'warning' as const },
    { id: 4, title: 'خطای سیستم', message: 'خطا در اتصال به درگاه پرداخت', time: '۲ ساعت پیش', type: 'error' as const }
  ];

  const periodOptions = [
    { id: 'week', label: 'هفته جاری', value: 'week' },
    { id: 'month', label: 'ماه جاری', value: 'month' },
    { id: 'quarter', label: 'فصل جاری', value: 'quarter' },
    { id: 'year', label: 'سال جاری', value: 'year' }
  ];

  const tabItems = [
    {
      id: 'overview',
      label: 'نمای کلی',
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Chart
            data={chartData}
            type="line"
            title="نمودار فروش ماهانه"
            height={300}
          />
          <Chart
            data={chartData}
            type="bar"
            title="نمودار مقایسه‌ای"
            height={300}
          />
        </div>
      )
    },
    {
      id: 'analytics',
      label: 'تحلیل‌ها',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
                  پیشرفت اهداف
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">فروش ماهانه</span>
                      <span className="text-sm font-medium">۷۵%</span>
                    </div>
                    <Progress value={75} color="blue" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">مشتریان جدید</span>
                      <span className="text-sm font-medium">۶۰%</span>
                    </div>
                    <Progress value={60} color="green" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">رضایت مشتری</span>
                      <span className="text-sm font-medium">۹۰%</span>
                    </div>
                    <Progress value={90} color="purple" />
                  </div>
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
                  محصولات پرفروش
                </h3>
                <div className="space-y-3">
                  {topProducts.slice(0, 5).map((product, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white text-right">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {product.sales} فروش
                        </p>
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {product.revenue} تومان
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: 'reports',
      label: 'گزارش‌ها',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-center">
              <Download className="w-4 h-4 ml-2" />
              دانلود گزارش PDF
            </Button>
            <Button variant="outline" className="justify-center">
              <Download className="w-4 h-4 ml-2" />
              دانلود گزارش Excel
            </Button>
            <Button variant="outline" className="justify-center">
              <Calendar className="w-4 h-4 ml-2" />
              برنامه‌ریزی گزارش
            </Button>
          </div>
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
                گزارش عملکرد
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="pb-3 text-gray-600 dark:text-gray-400">دوره</th>
                      <th className="pb-3 text-gray-600 dark:text-gray-400">فروش</th>
                      <th className="pb-3 text-gray-600 dark:text-gray-400">مشتریان</th>
                      <th className="pb-3 text-gray-600 dark:text-gray-400">سفارشات</th>
                      <th className="pb-3 text-gray-600 dark:text-gray-400">درآمد</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3">هفته جاری</td>
                      <td className="py-3">۱۲,۳۴۵</td>
                      <td className="py-3">۱,۲۳۴</td>
                      <td className="py-3">۵۶۷</td>
                      <td className="py-3">۱۲,۳۴۵,۶۷۸</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3">ماه جاری</td>
                      <td className="py-3">۴۵,۶۷۸</td>
                      <td className="py-3">۴,۵۶۷</td>
                      <td className="py-3">۲,۳۴۵</td>
                      <td className="py-3">۴۵,۶۷۸,۹۱۲</td>
                    </tr>
                    <tr>
                      <td className="py-3">سال جاری</td>
                      <td className="py-3">۵۶۷,۸۹۰</td>
                      <td className="py-3">۵۶,۷۸۹</td>
                      <td className="py-3">۲۳,۴۵۶</td>
                      <td className="py-3">۵۶۷,۸۹۰,۱۲۳</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-right">
            داشبورد
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 text-right">
            خوش آمدید به پنل مدیریت
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3 space-x-reverse">
          <Dropdown
            items={periodOptions}
            value={selectedPeriod}
            onSelect={(item: any) => setSelectedPeriod(item.value)}
            placeholder="انتخاب دوره"
          />
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            گزارش
          </Button>
        </div>
      </div>

      {/* Alerts */}
      <div className="space-y-3">
        <Alert
          type="info"
          title="به‌روزرسانی سیستم"
          message="سیستم در تاریخ ۱۴۰۳/۰۱/۲۰ به‌روزرسانی خواهد شد. لطفاً کارهای مهم خود را ذخیره کنید."
          dismissible
        />
        <Alert
          type="success"
          message="پرداخت با موفقیت انجام شد"
          dismissible
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-6 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className={`w-4 h-4 ml-1 ${
                      stat.change.type === 'increase' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-sm ${
                      stat.change.type === 'increase' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {stat.change.value}%
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  {stat.icon}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2">
          <Tabs items={tabItems} variant="pills" />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Orders */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-right">
                  سفارشات اخیر
                </h3>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {recentOrders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex-1 text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {order.customer}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {order.product}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {order.date}
                      </p>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {order.amount} تومان
                      </p>
                      <StatusBadge status={order.status} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
                اعلان‌ها
              </h3>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start space-x-3 space-x-reverse">
                    <div className="flex-shrink-0">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        notification.type === 'success' ? 'bg-green-500' :
                        notification.type === 'warning' ? 'bg-yellow-500' :
                        notification.type === 'error' ? 'bg-red-500' :
                        'bg-blue-500'
                      }`} />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
