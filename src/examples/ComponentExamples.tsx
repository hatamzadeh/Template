import React, { useState } from 'react';
import { 
  Button, 
  Input, 
  Modal, 
  DataTable, 
  Card, 
  CardHeader, 
  CardBody, 
  FormField 
} from '../components/common';
import { 
  StatusBadge, 
  LoadingSpinner, 
  LoadingButton 
} from '../components/ui';

const ComponentExamples: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Sample data for DataTable
  const sampleData = [
    { id: 1, name: 'احمد محمدی', email: 'ahmad@example.com', status: 'فعال' },
    { id: 2, name: 'فاطمه احمدی', email: 'fatemeh@example.com', status: 'غیرفعال' },
    { id: 3, name: 'علی رضایی', email: 'ali@example.com', status: 'فعال' },
  ];

  const columns = [
    { key: 'name', title: 'نام', dataIndex: 'name' as keyof typeof sampleData[0] },
    { key: 'email', title: 'ایمیل', dataIndex: 'email' as keyof typeof sampleData[0] },
    { key: 'status', title: 'وضعیت', dataIndex: 'status' as keyof typeof sampleData[0] },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            نمونه کامپوننت‌های فارسی
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            مجموعه کامپوننت‌های آماده برای پروژه‌های React فارسی
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Buttons Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">دکمه‌ها</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">اصلی</Button>
                  <Button variant="secondary">ثانویه</Button>
                  <Button variant="success">موفق</Button>
                  <Button variant="danger">خطر</Button>
                  <Button variant="ghost">شبح</Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button size="sm">کوچک</Button>
                  <Button size="md">متوسط</Button>
                  <Button size="lg">بزرگ</Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button loading>در حال بارگذاری</Button>
                  <Button disabled>غیرفعال</Button>
                  <Button fullWidth>تمام عرض</Button>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Form Fields Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">فیلدهای ورودی</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <FormField label="نام" name="name" required>
                  <Input 
                    placeholder="نام خود را وارد کنید"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </FormField>
                
                <FormField label="ایمیل" name="email" required error="ایمیل معتبر نیست">
                  <Input 
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </FormField>
                
                <FormField label="پیام" name="message" help="پیام خود را اینجا بنویسید">
                  <textarea 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="پیام خود را بنویسید..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </FormField>
              </div>
            </CardBody>
          </Card>

          {/* Status Badges Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">نشان‌های وضعیت</h2>
            </CardHeader>
            <CardBody>
              <div className="flex flex-wrap gap-3">
                <StatusBadge status="success">موفق</StatusBadge>
                <StatusBadge status="warning">هشدار</StatusBadge>
                <StatusBadge status="error">خطا</StatusBadge>
                <StatusBadge status="info">اطلاعات</StatusBadge>
                <StatusBadge status="gray">خاکستری</StatusBadge>
              </div>
            </CardBody>
          </Card>

          {/* Loading Components Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">کامپوننت‌های بارگذاری</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <LoadingSpinner size="sm" />
                  <LoadingSpinner size="md" />
                  <LoadingSpinner size="lg" />
                </div>
                <LoadingButton loading>دکمه بارگذاری</LoadingButton>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Data Table Section */}
        <Card className="mt-8">
          <CardHeader>
            <h2 className="text-xl font-semibold">جدول داده</h2>
          </CardHeader>
          <CardBody>
            <DataTable 
              data={sampleData} 
              columns={columns} 
              searchable 
              pagination={{ pageSize: 2 }}
            />
          </CardBody>
        </Card>

        {/* Modal Section */}
        <div className="mt-8 text-center">
          <Button 
            variant="primary" 
            onClick={() => setIsModalOpen(true)}
          >
            باز کردن مودال
          </Button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="مودال نمونه"
          size="md"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            این یک مودال نمونه است که می‌توانید از آن برای نمایش محتوای مختلف استفاده کنید.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              بستن
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              تایید
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ComponentExamples;