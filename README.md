# 🎨 Persian Frontend Template

یک قالب کامل و حرفه‌ای فرانت‌اند برای پروژه‌های React با پشتیبانی کامل از RTL، کامپوننت‌های پیشرفته داشبورد و طراحی مدرن.

## ✨ ویژگی‌ها

- ✅ **React 18 + TypeScript** - آخرین نسخه React با پشتیبانی کامل TypeScript
- ✅ **Tailwind CSS** - فریمورک CSS مدرن و قابل تنظیم
- ✅ **RTL Support** - پشتیبانی کامل از راست به چپ
- ✅ **Dark Mode** - حالت تاریک و روشن
- ✅ **Framer Motion** - انیمیشن‌های زیبا و روان
- ✅ **Responsive Design** - طراحی واکنش‌گرا برای تمام دستگاه‌ها
- ✅ **Component Library** - مجموعه کامپوننت‌های آماده
- ✅ **Modern UI/UX** - طراحی مدرن و کاربرپسند
- ✅ **Persian Typography** - فونت‌های فارسی بهینه
- ✅ **Accessibility** - استانداردهای دسترسی

## 🚀 شروع سریع

### نصب وابستگی‌ها

```bash
npm install
```

### اجرای پروژه

```bash
npm start
```

پروژه در آدرس `http://localhost:3000` اجرا می‌شود.

### ساخت برای تولید

```bash
npm run build
```

## 📁 ساختار پروژه

```
src/
├── components/          # کامپوننت‌های قابل استفاده مجدد
│   ├── common/         # کامپوننت‌های مشترک
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── DataTable.tsx
│   │   ├── Card.tsx
│   │   └── index.ts
│   └── ui/             # کامپوننت‌های UI
│       ├── StatusBadge.tsx
│       ├── LoadingSpinner.tsx
│       └── index.ts
├── contexts/           # Context های React
│   └── ThemeContext.tsx
├── layouts/            # Layout های مختلف
│   └── MainLayout.tsx
├── pages/              # صفحات اصلی
│   └── HomePage.tsx
├── types/              # تعریف انواع TypeScript
│   └── index.ts
├── utils/              # توابع کمکی
├── hooks/              # Custom Hooks
├── App.tsx
└── index.css
```

## 🎨 سیستم طراحی

### رنگ‌ها

```css
/* Primary Colors */
--primary-500: #3b82f6;  /* آبی اصلی */
--primary-600: #2563eb;  /* آبی تیره */

/* Secondary Colors */
--secondary-500: #a855f7; /* بنفش اصلی */
--secondary-600: #9333ea; /* بنفش تیره */

/* Status Colors */
--success-500: #22c55e;   /* سبز */
--warning-500: #f59e0b;   /* زرد */
--error-500: #ef4444;     /* قرمز */
--info-500: #3b82f6;      /* آبی */
```

### فونت‌ها

- **Vazir** - فونت اصلی فارسی
- **Vazirmatn** - فونت جایگزین فارسی
- **System Fonts** - فونت‌های سیستم

## 🧩 کامپوننت‌های موجود

### Button

```tsx
import { Button } from './components/common';

<Button variant="primary" size="md" loading={false}>
  دکمه
</Button>
```

### Input

```tsx
import { Input, FormField } from './components/common';

<FormField label="نام" required error="خطا">
  <Input placeholder="نام خود را وارد کنید" />
</FormField>
```

### Modal

```tsx
import { Modal, ModalHeader, ModalBody, ModalFooter } from './components/common';

<Modal isOpen={isOpen} onClose={onClose} title="عنوان">
  <ModalBody>
    محتوای مودال
  </ModalBody>
  <ModalFooter>
    <Button onClick={onClose}>بستن</Button>
  </ModalFooter>
</Modal>
```

### DataTable

```tsx
import { DataTable } from './components/common';

const columns = [
  { key: 'name', title: 'نام', dataIndex: 'name' },
  { key: 'email', title: 'ایمیل', dataIndex: 'email' },
];

<DataTable 
  data={users} 
  columns={columns} 
  searchable 
  pagination={paginationConfig}
/>
```

### Card

```tsx
import { Card, CardHeader, CardBody, CardFooter } from './components/common';

<Card hover clickable>
  <CardHeader>
    <h3>عنوان کارت</h3>
  </CardHeader>
  <CardBody>
    محتوای کارت
  </CardBody>
</Card>
```

## 🌙 Dark Mode

```tsx
import { useTheme } from './contexts/ThemeContext';

const { theme, toggleTheme, setTheme } = useTheme();

// تغییر حالت
toggleTheme();

// تنظیم حالت خاص
setTheme('dark');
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

```css
/* Mobile First */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

## ♿ Accessibility

- پشتیبانی از Screen Reader
- Navigation با کیبورد
- Focus States مناسب
- ARIA Labels

## 🔧 تنظیمات

### Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'iran-sans': ['Vazir', 'Vazirmatn', 'sans-serif'],
      },
      // ... سایر تنظیمات
    },
  },
}
```

### TypeScript Config

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  }
}
```

## 📦 وابستگی‌ها

### اصلی

- `react` - کتابخانه اصلی React
- `react-dom` - DOM renderer
- `typescript` - TypeScript support

### UI و استایل

- `tailwindcss` - فریمورک CSS
- `@tailwindcss/forms` - استایل‌های فرم
- `@tailwindcss/typography` - استایل‌های تایپوگرافی

### انیمیشن و تعامل

- `framer-motion` - انیمیشن‌ها
- `lucide-react` - آیکون‌ها

### روتینگ

- `react-router-dom` - مدیریت مسیرها

## 🚀 استقرار

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# آپلود فولدر build
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
npm run build
npx gh-pages -d build
```

## 🤝 مشارکت

1. Fork کنید
2. Branch جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات را commit کنید (`git commit -m 'Add amazing feature'`)
4. Branch را push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## 📞 پشتیبانی

برای سوالات و پشتیبانی:

- 📧 Email: support@example.com
- 💬 Discord: [لینک سرور]
- 📱 Telegram: [@username]

---

**ساخته شده با ❤️ برای جامعه توسعه‌دهندگان ایرانی**