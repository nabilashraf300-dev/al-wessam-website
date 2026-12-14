'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { faqItems } from '@/data/faq';
import SectionHeading from './SectionHeading';

export default function FaqSection() {
  const { locale, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-18 bg-[#F8F9FB] border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          badge={locale === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          title={
            locale === 'ar'
              ? 'إجابات سريعة حول شركة الوسام للمقاولات'
              : 'Key Questions About Al Wessam Contracting'
          }
          align="center"
        />

        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-start flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-sm sm:text-base font-extrabold text-[#05162B]">
                    <HelpCircle className="w-5 h-5 text-[#0B3A6E] shrink-0" />
                    <span>{t(item.q)}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A6111B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {t(item.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
