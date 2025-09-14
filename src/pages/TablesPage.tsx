import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Eye, 
  Plus,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { Card, Button, DataTable, Input } from '../components/common';
import { StatusBadge, Dropdown } from '../components/ui';

const TablesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Sample data for different table types
  const usersData = [
    { id: 1, name: 'احمد محمدی', email: 'ahmad@example.com', role: 'مدیر', status: 'active', joinDate: '۱۴۰۳/۰۱/۱۵' },
    { id: 2, name: 'فاطمه احمدی', email: 'fateme@example.com', role: 'کاربر', status: 'inactive', joinDate: '۱۴۰۳/۰۱/۱۴' },
    { id: 3, name: 'علی رضایی', email: 'ali@example.com', role: 'ویرایشگر', status: 'active', joinDate: '۱۴۰۳/۰۱/۱۳' },
    { id: 4, name: 'مریم کریمی', email: 'maryam@example.com', role: 'کاربر', status: 'active', joinDate: '۱۴۰۳/۰۱/۱۲' },
    { id: 5, name: 'حسن نوری', email: 'hasan@example.com', role: 'مدیر', status: 'pending', joinDate: '۱۴۰۳/۰۱/۱۱' }
  ];

  const productsData = [
    { id: 1, name: 'لپ‌تاپ اپل', category: 'کامپیوتر', price: '۲۵,۰۰۰,۰۰۰', stock: 15, status: 'available' },
    { id: 2, name: 'گوشی سامسونگ', category: 'موبایل', price: '۸,۵۰۰,۰۰۰', stock: 0, status: 'out_of_stock' },
    { id: 3, name: 'تبلت آیپد', category: 'تبلت', price: '۱۲,۰۰۰,۰۰۰', stock: 8, status: 'available' },
    { id: 4, name: 'هدفون سونی', category: 'صوتی', price: '۱,۲۰۰,۰۰۰', stock: 25, status: 'available' },
    { id: 5, name: 'موس گیمینگ', category: 'جانبی', price: '۸۰۰,۰۰۰', stock: 3, status: 'low_stock' }
  ];

  const ordersData = [
    { id: 1, customer: 'احمد محمدی', product: 'لپ‌تاپ اپل', amount: '۲۵,۰۰۰,۰۰۰', status: 'delivered', date: '۱۴۰۳/۰۱/۱۵' },
    { id: 2, customer: 'فاطمه احمدی', product: 'گوشی سامسونگ', amount: '۸,۵۰۰,۰۰۰', status: 'pending', date: '۱۴۰۳/۰۱/۱۴' },
    { id: 3, customer: 'علی رضایی', product: 'تبلت آیپد', amount: '۱۲,۰۰۰,۰۰۰', status: 'shipped', date: '۱۴۰۳/۰۱/۱۳' },
    { id: 4, customer: 'مریم کریمی', product: 'هدفون سونی', amount: '۱,۲۰۰,۰۰۰', status: 'delivered', date: '۱۴۰۳/۰۱/۱۲' },
    { id: 5, customer: 'حسن نوری', product: 'موس گیمینگ', amount: '۸۰۰,۰۰۰', status: 'cancelled', date: '۱۴۰۳/۰۱/۱۱' }
  ];

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: 'success' | 'warning' | 'error' | 'info' | 'gray' | 'delivered' | 'pending' | 'shipped' | 'cancelled' } = {
      active: 'success',
      inactive: 'gray',
      pending: 'warning',
      available: 'success',
      out_of_stock: 'error',
      low_stock: 'warning',
      delivered: 'delivered',
      shipped: 'shipped',
      cancelled: 'cancelled'
    };
    return <StatusBadge status={statusMap[status] || 'gray'} size="sm" />;
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortButton = ({ field, children }: { field: string; children: React.ReactNode }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 space-x-reverse hover:text-gray-700 dark:hover:text-gray-300"
    >
      <span>{children}</span>
      {sortField === field && (
        sortDirection === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
      )}
    </button>
  );

  const ActionButtons = () => (
    <div className="flex items-center space-x-2 space-x-reverse">
      <Button variant="ghost" size="sm">
        <Eye className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm">
        <Edit className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-right">
            جداول
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 text-right">
            انواع جداول از ساده تا پیشرفته
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3 space-x-reverse">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            خروجی
          </Button>
          <Button size="sm">
            <Plus className="w-4 h-4 ml-2" />
            افزودن
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="جستجو..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex items-center space-x-3 space-x-reverse">
              <Dropdown
                items={[
                  { id: 'all', label: 'همه', value: 'all' },
                  { id: 'active', label: 'فعال', value: 'active' },
                  { id: 'inactive', label: 'غیرفعال', value: 'inactive' }
                ]}
                placeholder="فیلتر وضعیت"
              />
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 ml-2" />
                فیلتر
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Simple Table */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            جدول ساده - کاربران
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3 text-gray-600 dark:text-gray-400">
                    <SortButton field="name">نام</SortButton>
                  </th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">
                    <SortButton field="email">ایمیل</SortButton>
                  </th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">
                    <SortButton field="role">نقش</SortButton>
                  </th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">
                    <SortButton field="status">وضعیت</SortButton>
                  </th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">
                    <SortButton field="joinDate">تاریخ عضویت</SortButton>
                  </th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 font-medium text-gray-900 dark:text-white">{user.name}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{user.email}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{user.role}</td>
                    <td className="py-3">{getStatusBadge(user.status)}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{user.joinDate}</td>
                    <td className="py-3">
                      <ActionButtons />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Advanced Table with DataTable Component */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            جدول پیشرفته - محصولات
          </h3>
          <DataTable
            data={productsData}
            columns={[
              { key: 'name', title: 'نام محصول', dataIndex: 'name' as keyof typeof productsData[0] },
              { key: 'category', title: 'دسته‌بندی', dataIndex: 'category' as keyof typeof productsData[0] },
              { key: 'price', title: 'قیمت', dataIndex: 'price' as keyof typeof productsData[0] },
              { key: 'stock', title: 'موجودی', dataIndex: 'stock' as keyof typeof productsData[0] },
              { 
                key: 'status', 
                title: 'وضعیت', 
                dataIndex: 'status' as keyof typeof productsData[0],
                render: (value: any) => getStatusBadge(value)
              }
            ]}
            searchable
            sortable
            pagination={{ pageSize: 3 }}
          />
        </div>
      </Card>

      {/* Orders Table with Actions */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            جدول سفارشات با عملیات
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3 text-gray-600 dark:text-gray-400">شماره سفارش</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">مشتری</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">محصول</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">مبلغ</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">وضعیت</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">تاریخ</th>
                  <th className="pb-3 text-gray-600 dark:text-gray-400">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {ordersData.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 font-medium text-gray-900 dark:text-white">#{order.id}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{order.customer}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{order.product}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{order.amount} تومان</td>
                    <td className="py-3">{getStatusBadge(order.status)}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{order.date}</td>
                    <td className="py-3">
                      <ActionButtons />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Table with Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">کل کاربران</h4>
            <p className="text-3xl font-bold text-blue-600">۱۲۳</p>
          </div>
        </Card>
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">محصولات فعال</h4>
            <p className="text-3xl font-bold text-green-600">۴۵</p>
          </div>
        </Card>
        <Card>
          <div className="p-6 text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">سفارشات امروز</h4>
            <p className="text-3xl font-bold text-purple-600">۸</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TablesPage;
