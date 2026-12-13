'use client';

import React from 'react';
import Link from 'next/link';
import {
  Building2,
  HardHat,
  Landmark,
  Trees,
  Layers,
  Sparkles,
  Route,
  Wrench,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Cog,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { coreServices, specializedActivities } from '@/data/services';
import { companyInfo } from '@/data/company';
import SectionHeading from '@/components/SectionHeading';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  hardHat: HardHat,
  landmark: Landmark,
  trees: Trees,
  layers: Layers,
  sparkles: Sparkles,
  route: Route,
  wrench: Wrench,
};

export default function ServicesPage() {
  const { locale, t } = useLanguage();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="relative bg-[#05162B] text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs font-bold">
            <span>{locale === 'ar' ? 'نطاق خدمات الشركة والأنشطة الفنية' : 'Core Sectors & Specialized Engineering'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {locale === 'ar' ? 'خدماتنا وأنشطتنا المتخصصة' : 'Our Contracting Services & Activities'}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {locale === 'ar'
              ? 'نقدم حلولاً إنشائية وفنية متكاملة تلبي متطلبات الجهات الحكومية والأمانات والقطاع الخاص بأعلى معايير الجودة والسلامة.'
              : 'Integrated construction, heritage, landscaping, and geotechnical solutions tailored for Saudi government authorities and private developments.'}
          </p>
        </div>
      </section>

      {/* 8 Core Service Sectors */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge={locale === 'ar' ? 'القطاعات الثمانية الرئيسية' : '8 Core Contracting Sectors'}
            title={locale === 'ar' ? 'نطاق خدمات شركة الوسام للمقاولات' : 'Core Service Capabilities'}
            subtitle={
              locale === 'ar'
                ? 'تم توثيق كل قطاع بأعمال فعلية منفذة لصالح الأمانات والوزارات والقطاع التجاري في المملكة.'
                : 'Every sector is backed by delivered projects for Saudi municipalities, ministries, and commercial developers.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {coreServices.map((srv) => {
              const Icon = iconMap[srv.icon] || Building2;
              return (
                <div
                  key={srv.id}
                  id={srv.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#0B3A6E]/30 transition-all flex flex-col sm:flex-row"
                >
                  <div className="sm:w-2/5 relative min-h-[210px] bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={srv.image}
                      alt={t(srv.title)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 start-3 w-10 h-10 rounded-xl bg-[#05162B]/90 text-[#DFAF4E] flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <h3 className="text-xl font-extrabold text-[#05162B]">
                        {t(srv.title)}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {t(srv.description)}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {srv.highlights[locale].map((hl, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0B3A6E] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-slate-100">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A6111B] hover:text-[#0B3A6E] transition-colors"
                      >
                        <span>{locale === 'ar' ? 'اطلب عرض سعر لهذه الخدمة' : 'Request Proposal for This Service'}</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 Specialized Technical Activities (with real site photos from PDF page 9!) */}
      <section className="py-18 bg-[#F8F9FB] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge={locale === 'ar' ? 'الأعمال الفنية والإنشائية المتخصصة' : 'Specialized Technical Activities'}
            title={
              locale === 'ar'
                ? 'أنشطة هندسية وجيوتقنية متقدمة'
                : '9 Specialized Civil & Geotechnical Capabilities'
            }
            subtitle={
              locale === 'ar'
                ? 'مجموعة متكاملة من الأعمال الهندسية الدقيقة للمواقع الجبلية والطرق والساحات وفق أعلى معايير السلامة.'
                : 'Specialized engineering disciplines built for Saudi Arabia’s mountainous corridors, civic plazas, and major public infrastructure.'
            }
          />

          {/* 6 Photographed Technical Activities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializedActivities.filter((a) => a.image).map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={act.image}
                    alt={t(act.title)}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-md bg-[#05162B]/85 text-[#DFAF4E] text-[11px] font-bold">
                    {t(act.subtitle)}
                  </div>
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="text-base font-extrabold text-[#05162B]">
                    {t(act.title)}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(act.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Remaining 3 Specialized Activities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {specializedActivities.filter((a) => !a.image).map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#0B3A6E] transition-colors space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B3A6E]/10 text-[#0B3A6E] flex items-center justify-center">
                  <Cog className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-[#A6111B]">{t(act.subtitle)}</div>
                <h3 className="text-base font-extrabold text-[#05162B]">
                  {t(act.title)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(act.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-qualification & Readiness CTA */}
      <section className="py-16 bg-[#05162B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#DFAF4E] text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>{locale === 'ar' ? 'الجاهزية للتأهيل والتعاون' : 'Pre-Qualification & Partnership Readiness'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              {locale === 'ar'
                ? 'جاهزية فنية وإدارية كاملة للمشاريع الحكومية والخاصة'
                : 'Full Technical & Administrative Readiness for Government & Private Projects'}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {locale === 'ar'
                ? 'نمتلك خبرة موثوقة في التعامل مع الجهات الرسمية، والتزاماً تاماً بمتطلبات الجودة والسلامة، وتنفيذ المشاريع ضمن الجداول الزمنية المعتمدة.'
                : 'Backed by proven coordination with official authorities, strict quality and safety compliance, and consistent on-schedule delivery.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-[#A6111B] hover:bg-[#8D0C15] text-white font-bold text-sm transition-colors"
            >
              {locale === 'ar' ? 'تواصل لطلب التأهيل' : 'Request Pre-Qualification'}
            </Link>
            <a
              href={companyInfo.whatsappUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
            >
              {locale === 'ar' ? 'تحدث معنا عبر واتساب' : 'Discuss on WhatsApp'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
