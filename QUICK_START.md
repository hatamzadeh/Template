# 🚀 راهنمای شروع سریع

## نصب و اجرا

```bash
# نصب وابستگی‌ها
npm install

# اجرای پروژه
npm start
```

پروژه در آدرس `http://localhost:3000` اجرا می‌شود.

## 📁 ساختار اصلی

```
src/
├── components/          # کامپوننت‌های قابل استفاده مجدد
│   ├── common/         # کامپوننت‌های مشترک
│   └── ui/             # کامپوننت‌های UI
├── contexts/           # Context های React
├── layouts/            # Layout های مختلف
├── pages/              # صفحات اصلی
├── types/              # تعریف انواع TypeScript
└── examples/           # نمونه‌های استفاده
```

## 🎨 استفاده از کامپوننت‌ها

### Button

```tsx
import { Button } from './components/common';

<Button variant="primary" size="md">
  دکمه من
</Button>
```

### Input

```tsx
import { Input, FormField } from './components/common';

<FormField label="نام" required>
  <Input placeholder="نام خود را وارد کنید" />
</FormField>
```

### Modal

```tsx
import { Modal } from './components/common';

<Modal isOpen={isOpen} onClose={onClose} title="عنوان">
  محتوای مودال
</Modal>
```

### DataTable

```tsx
import { DataTable } from './components/common';

const columns = [
  { key: 'name', title: 'نام', dataIndex: 'name' },
  { key: 'email', title: 'ایمیل', dataIndex: 'email' },
];

<DataTable data={data} columns={columns} searchable />
```

## 🌙 Dark Mode

```tsx
import { useTheme } from './contexts/ThemeContext';

const { theme, toggleTheme } = useTheme();

// تغییر حالت
<button onClick={toggleTheme}>
  {theme === 'light' ? 'تاریک' : 'روشن'}
</button>
```

## 🎭 انیمیشن‌ها

```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  محتوای انیمیشن‌دار
</motion.div>
```

## 📱 Responsive Design

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* محتوا */}
</div>
```

## 🎯 نکات مهم

1. **RTL Support**: تمام کامپوننت‌ها از راست به چپ پشتیبانی می‌کنند
2. **TypeScript**: تمام کامپوننت‌ها دارای type safety هستند
3. **Accessibility**: استانداردهای دسترسی رعایت شده‌اند
4. **Performance**: بهینه‌سازی شده برای عملکرد بالا

## 🔧 سفارشی‌سازی

### رنگ‌ها

```css
/* در tailwind.config.js */
colors: {
  primary: {
    500: '#3b82f6',  // آبی اصلی
    600: '#2563eb',  // آبی تیره
  }
}
```

### فونت‌ها

```css
/* در index.css */
font-family: 'Vazir', 'Vazirmatn', sans-serif;
```

## 📞 پشتیبانی

برای سوالات و راهنمایی بیشتر، فایل `README.md` را مطالعه کنید.
