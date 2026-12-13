'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { companyInfo } from '@/data/company';

export default function FloatingWhatsApp() {
  const { locale } = useLanguage();

  return (
    <a
      href={companyInfo.whatsappUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === 'ar' ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
      className={`fixed bottom-6 z-40 group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-xl shadow-emerald-900/30 transition-all duration-300 hover:scale-105 ${
        locale === 'ar' ? 'left-6' : 'right-6'
      }`}
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-sm font-bold hidden sm:inline">
        {locale === 'ar' ? 'واتساب مباشر' : 'WhatsApp Us'}
      </span>
    </a>
  );
}
