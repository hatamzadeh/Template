import React, { useState } from 'react';
import { Send, User, Mail, Phone, MapPin, Calendar, FileText, Upload } from 'lucide-react';
import { Card, Button, Input, FormField } from '../components/common';
import { Tabs, Alert, Progress, Dropdown } from '../components/ui';

const FormsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    birthDate: '',
    gender: '',
    interests: [] as string[],
    message: '',
    file: null as File | null
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const genderOptions = [
    { id: 'male', label: 'مرد', value: 'male' },
    { id: 'female', label: 'زن', value: 'female' },
    { id: 'other', label: 'سایر', value: 'other' }
  ];

  const interestOptions = [
    { id: 'tech', label: 'تکنولوژی', value: 'tech' },
    { id: 'sports', label: 'ورزش', value: 'sports' },
    { id: 'music', label: 'موسیقی', value: 'music' },
    { id: 'travel', label: 'سفر', value: 'travel' },
    { id: 'books', label: 'کتاب', value: 'books' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) newErrors.name = 'نام الزامی است';
    if (!formData.email.trim()) newErrors.email = 'ایمیل الزامی است';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'ایمیل نامعتبر است';
    if (!formData.phone.trim()) newErrors.phone = 'شماره تلفن الزامی است';
    if (!formData.message.trim()) newErrors.message = 'پیام الزامی است';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, file }));
    }
  };

  const interestTabs = [
    {
      id: 'basic',
      label: 'اطلاعات پایه',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="نام کامل" name="name" required error={errors.name}>
              <Input
                value={formData.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
                placeholder="نام و نام خانوادگی خود را وارد کنید"
                leftIcon={<User className="w-4 h-4" />}
              />
            </FormField>
            
            <FormField label="ایمیل" name="email" required error={errors.email}>
              <Input
                type="email"
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('email', e.target.value)}
                placeholder="example@domain.com"
                leftIcon={<Mail className="w-4 h-4" />}
              />
            </FormField>
            
            <FormField label="شماره تلفن" name="phone" required error={errors.phone}>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('phone', e.target.value)}
                placeholder="09123456789"
                leftIcon={<Phone className="w-4 h-4" />}
              />
            </FormField>
            
            <FormField label="تاریخ تولد" name="birthDate">
              <Input
                type="date"
                value={formData.birthDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('birthDate', e.target.value)}
                leftIcon={<Calendar className="w-4 h-4" />}
              />
            </FormField>
          </div>
          
          <FormField label="آدرس" name="address">
            <Input
              value={formData.address}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('address', e.target.value)}
              placeholder="آدرس کامل خود را وارد کنید"
              leftIcon={<MapPin className="w-4 h-4" />}
            />
          </FormField>
        </div>
      )
    },
    {
      id: 'details',
      label: 'جزئیات',
      content: (
        <div className="space-y-6">
          <FormField label="جنسیت" name="gender">
            <Dropdown
              items={genderOptions}
              value={formData.gender}
              onSelect={(item: any) => handleInputChange('gender', item.value)}
              placeholder="انتخاب جنسیت"
            />
          </FormField>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 text-right">
              علایق
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {interestOptions.map((option) => (
                <label key={option.id} className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(option.value)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        handleInputChange('interests', [...formData.interests, option.value]);
                      } else {
                        handleInputChange('interests', formData.interests.filter(i => i !== option.value));
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          
          <FormField label="پیام" name="message" required error={errors.message}>
            <textarea
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder="پیام خود را بنویسید..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-right"
            />
          </FormField>
        </div>
      )
    },
    {
      id: 'upload',
      label: 'آپلود فایل',
      content: (
        <div className="space-y-6">
          <FormField label="آپلود فایل" name="file">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                فایل خود را اینجا بکشید یا کلیک کنید
              </p>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
              >
                انتخاب فایل
              </label>
              {formData.file && (
                <p className="text-sm text-green-600 mt-2">
                  فایل انتخاب شده: {formData.file.name}
                </p>
              )}
            </div>
          </FormField>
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
            فرم‌ها
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 text-right">
            انواع فرم‌های ساده و پیشرفته
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3 space-x-reverse">
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 ml-2" />
            ذخیره پیش‌نویس
          </Button>
        </div>
      </div>

      {/* Success Alert */}
      {showSuccess && (
        <Alert
          type="success"
          title="موفقیت"
          message="فرم با موفقیت ارسال شد!"
          dismissible
          onDismiss={() => setShowSuccess(false)}
        />
      )}

      {/* Form Progress */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            پیشرفت تکمیل فرم
          </h3>
          <Progress
            value={Object.values(formData).filter(value => 
              value !== '' && value !== null && (Array.isArray(value) ? value.length > 0 : true)
            ).length * 12.5}
            label="درصد تکمیل"
            color="blue"
          />
        </div>
      </Card>

      {/* Main Form */}
      <Card>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs items={interestTabs} variant="pills" />
            
            <div className="flex items-center justify-end space-x-3 space-x-reverse pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormData({
                  name: '', email: '', phone: '', address: '', birthDate: '',
                  gender: '', interests: [], message: '', file: null
                })}
              >
                پاک کردن
              </Button>
              <Button
                type="submit"
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2" />
                    در حال ارسال...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 ml-2" />
                    ارسال فرم
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </Card>

      {/* Form Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simple Contact Form */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              فرم تماس ساده
            </h3>
            <form className="space-y-4">
              <Input
                placeholder="نام شما"
                leftIcon={<User className="w-4 h-4" />}
              />
              <Input
                type="email"
                placeholder="ایمیل شما"
                leftIcon={<Mail className="w-4 h-4" />}
              />
              <textarea
                placeholder="پیام شما..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-right"
              />
              <Button className="w-full">
                <Send className="w-4 h-4 ml-2" />
                ارسال پیام
              </Button>
            </form>
          </div>
        </Card>

        {/* Login Form */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
              فرم ورود
            </h3>
            <form className="space-y-4">
              <Input
                type="email"
                placeholder="ایمیل"
                leftIcon={<Mail className="w-4 h-4" />}
              />
              <Input
                type="password"
                placeholder="رمز عبور"
              />
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">مرا به خاطر بسپار</span>
                </label>
                <button className="text-sm text-blue-600 hover:text-blue-500">
                  فراموشی رمز عبور
                </button>
              </div>
              <Button className="w-full">
                ورود
              </Button>
            </form>
          </div>
        </Card>
      </div>

      {/* Form Types Information */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
            انواع فرم‌ها
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">فرم‌های ساده</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">فرم‌های تماس، ورود و ثبت‌نام</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">فرم‌های پیشرفته</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">فرم‌های چند مرحله‌ای با اعتبارسنجی</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">فرم‌های تخصصی</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">فرم‌های آپلود فایل و داده‌های پیچیده</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FormsPage;
