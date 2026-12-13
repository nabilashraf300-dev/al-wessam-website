'use client';

import React, { useState } from 'react';
import { ShieldCheck, Eye, Calendar, Hash, Award } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { certificates, type CertCategory, type CertificateItem } from '@/data/certifications';
import SectionHeading from '@/components/SectionHeading';
import CertificateModal from '@/components/CertificateModal';

const filterTabs: { id: 'all' | CertCategory; label: { ar: string; en: string } }[] = [
  { id: 'all', label: { ar: 'جميع الوثائق والشهادات', en: 'All Credentials' } },
  { id: 'classification', label: { ar: 'التصنيف والاعتمادات', en: 'Classification & Memberships' } },
  { id: 'safety', label: { ar: 'الجودة والسلامة المهنية', en: 'Quality & Safety' } },
  { id: 'compliance', label: { ar: 'التوطين والامتثال الحكومي', en: 'Government Compliance' } },
  { id: 'tax', label: { ar: 'التراخيص والضرائب', en: 'Licensing & Tax' } },
];

export default function CertificationsPage() {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | CertCategory>('all');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const visibleCerts =
    activeTab === 'all'
      ? certificates
      : certificates.filter((c) => c.category === activeTab);

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="relative bg-[#05162B] text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>{locale === 'ar' ? 'وثائق الاعتماد والتراخيص والشهادات الرسمية' : 'Official Saudi Accreditations & Compliance'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {locale === 'ar' ? 'الشهادات والأوراق النظامية' : 'Certifications & Company Documents'}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {locale === 'ar'
              ? 'نضع بين أيديكم النسخ الرسمية الموثقة من تصنيفات وشهادات شركة الوسام للمقاولات الصادرة عن الوزارات والهيئات السعودية المعتمدة.'
              : 'Verified official certificates, government classifications, safety records, and licensing credentials issued by Saudi regulatory authorities.'}
          </p>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="py-18 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge={locale === 'ar' ? '12 وثيقة وشهادة رسمية معتمدة' : '12 Verified Official Documents'}
            title={locale === 'ar' ? 'اضغط على أي شهادة لمعاينتها بدقة عالية' : 'Click Any Certificate to Inspect Full Document'}
          />

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0B3A6E] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B3A6E]'
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#0B3A6E]/40 transition-all flex flex-col cursor-pointer"
              >
                {/* Certificate Preview Thumbnail */}
                <div className="relative h-52 bg-slate-100 overflow-hidden border-b border-slate-100 flex items-center justify-center p-3">
                  <img
                    src={cert.image}
                    alt={t(cert.title)}
                    loading="lazy"
                    className="max-h-full w-auto object-contain rounded shadow-sm transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#05162B]/0 group-hover:bg-[#05162B]/40 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#05162B] text-xs font-extrabold shadow-lg">
                      <Eye className="w-4 h-4 text-[#0B3A6E]" />
                      {locale === 'ar' ? 'معاينة الشهادة' : 'Inspect Document'}
                    </span>
                  </div>
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-[#05162B]/85 text-[#DFAF4E] text-[11px] font-bold">
                    {t(cert.categoryLabel)}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[#A6111B]">
                      {t(cert.authority)}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#05162B] group-hover:text-[#0B3A6E] transition-colors">
                      {t(cert.title)}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      {t(cert.highlight)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-500 font-mono" dir="ltr">
                      <Hash className="w-3.5 h-3.5 text-[#0B3A6E]" />
                      {cert.number}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                      <Calendar className="w-3.5 h-3.5" />
                      {t(cert.validUntil)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Transparency & Compliance Notice */}
          <div className="bg-[#05162B] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <ShieldCheck className="w-10 h-10 text-[#DFAF4E] shrink-0" />
            <div className="space-y-1">
              <h3 className="text-base font-extrabold">
                {locale === 'ar' ? 'التحقق الإلكتروني المباشر' : 'Electronic Verification Ready'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {locale === 'ar'
                  ? 'تتضمن جميع الوثائق المعروضة رموز التحقق الإلكتروني (QR) الرسمية الصادرة من منصات بلدي، مقاول، منشآت، قوى، التأمينات الاجتماعية، وهيئة الزكاة والضريبة والجمارك.'
                  : 'All displayed official documents feature electronic QR verification issued directly by Balady, Muqawil (SCA), Monsha’at, Qiwa, GOSI, and ZATCA.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
}
