import React, { useState } from 'react';
import { Download, RefreshCw, Settings } from 'lucide-react';
import { Card, Button } from '../components/common';
import { Chart, Dropdown } from '../components/ui';

const ChartsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Sample data for different chart types
  const salesData = [
    { label: 'فروردین', value: 4000 },
    { label: 'اردیبهشت', value: 3000 },
    { label: 'خرداد', value: 2000 },
    { label: 'تیر', value: 2780 },
    { label: 'مرداد', value: 1890 },
    { label: 'شهریور', value: 2390 },
    { label: 'مهر', value: 3490 }
  ];

  const revenueData = [
    { label: 'محصولات', value: 45, color: '#3B82F6' },
    { label: 'خدمات', value: 30, color: '#10B981' },
    { label: 'مشاوره', value: 15, color: '#F59E0B' },
    { label: 'پشتیبانی', value: 10, color: '#EF4444' }
  ];

  const userGrowthData = [
    { label: 'Q1', value: 1200 },
    { label: 'Q2', value: 1900 },
    { label: 'Q3', value: 3000 },
    { label: 'Q4', value: 5000 }
  ];

  const categoryData = [
    { label: 'کامپیوتر', value: 35 },
    { label: 'موبایل', value: 25 },
    { label: 'تبلت', value: 20 },
    { label: 'صوتی', value: 15 },
    { label: 'جانبی', value: 5 }
  ];

  const periodOptions = [
    { id: 'week', label: 'هفته جاری', value: 'week' },
    { id: 'month', label: 'ماه جاری', value: 'month' },
    { id: 'quarter', label: 'فصل جاری', value: 'quarter' },
    { id: 'year', label: 'سال جاری', value: 'year' }
  ];

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-right">
            نمودارها
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 text-right">
            انواع نمودارها و گراف‌های تحلیلی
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
            <RefreshCw className="w-4 h-4 ml-2" />
            به‌روزرسانی
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            دانلود
          </Button>
        </div>
      </div>

      {/* Chart Types Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <Chart
          data={salesData}
          type="line"
          title="نمودار فروش ماهانه"
          height={300}
        />

        {/* Bar Chart */}
        <Chart
          data={salesData}
          type="bar"
          title="مقایسه فروش ماهانه"
          height={300}
        />

        {/* Pie Chart */}
        <Chart
          data={revenueData}
          type="pie"
          title="توزیع درآمد بر اساس بخش"
          height={300}
        />

        {/* Area Chart */}
        <Chart
          data={userGrowthData}
          type="area"
          title="رشد کاربران فصلی"
          height={300}
        />
      </div>

      {/* Advanced Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Distribution */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              توزیع دسته‌بندی محصولات
            </h3>
            <Chart
              data={categoryData}
              type="pie"
              height={250}
              showLegend={false}
            />
          </div>
        </Card>

        {/* Revenue Comparison */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              مقایسه درآمد
            </h3>
            <Chart
              data={revenueData}
              type="bar"
              height={250}
              showLegend={false}
            />
          </div>
        </Card>

        {/* Growth Trend */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              روند رشد
            </h3>
            <Chart
              data={userGrowthData}
              type="line"
              height={250}
              showLegend={false}
            />
          </div>
        </Card>
      </div>

      {/* Interactive Charts */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-right">
              نمودارهای تعاملی
            </h3>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 ml-2" />
              تنظیمات
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3 text-right">
                فروش روزانه
              </h4>
              <Chart
                data={salesData}
                type="area"
                height={200}
                showLegend={false}
              />
            </div>
            
            <div>
              <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3 text-right">
                عملکرد فصلی
              </h4>
              <Chart
                data={userGrowthData}
                type="bar"
                height={200}
                showLegend={false}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Chart Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">کل فروش</h4>
            <p className="text-3xl font-bold text-blue-600">۱۲,۳۴۵,۶۷۸</p>
            <p className="text-sm text-green-600 mt-1">+۱۲% از ماه قبل</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">مشتریان جدید</h4>
            <p className="text-3xl font-bold text-green-600">۱,۲۳۴</p>
            <p className="text-sm text-green-600 mt-1">+۸% از ماه قبل</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">نرخ تبدیل</h4>
            <p className="text-3xl font-bold text-purple-600">۳.۲%</p>
            <p className="text-sm text-red-600 mt-1">-۰.۵% از ماه قبل</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">میانگین سفارش</h4>
            <p className="text-3xl font-bold text-orange-600">۲,۵۶۷,۰۰۰</p>
            <p className="text-sm text-green-600 mt-1">+۱۵% از ماه قبل</p>
          </div>
        </Card>
      </div>

      {/* Chart Types Information */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            انواع نمودارها
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">نمودار خطی</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">مناسب برای نمایش روند و تغییرات در طول زمان</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">نمودار ستونی</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">مناسب برای مقایسه مقادیر مختلف</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">نمودار دایره‌ای</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">مناسب برای نمایش توزیع و درصدها</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">نمودار ناحیه‌ای</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">مناسب برای نمایش حجم و مساحت</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ChartsPage;
