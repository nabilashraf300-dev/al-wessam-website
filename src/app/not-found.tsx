'use client';

import React from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { locale } = useLanguage();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20 space-y-5">
      <div className="text-7xl font-black text-[#0B3A6E]/20" dir="ltr">404</div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#05162B]">
        {locale === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
      </h1>
      <p className="text-slate-600 max-w-md text-sm">
        {locale === 'ar'
          ? 'عذراً، الرابط الذي تبحث عنه غير متوفر. يمكنك العودة إلى الصفحة الرئيسية لشركة الوسام للمقاولات.'
          : 'Sorry, the page you are looking for does not exist. You can return to the Al Wessam Contracting homepage.'}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B3A6E] hover:bg-[#082344] text-white font-bold text-sm transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>{locale === 'ar' ? 'العودة للرئيسية' : 'Back to Homepage'}</span>
      </Link>
    </div>
  );
}
