'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Target,
  Eye,
  Compass,
  CheckCircle2,
  Award,
  Users,
  Quote,
  Building2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  companyInfo,
  aboutContent,
  chairmanMessage,
  methodologyStages,
  orgStructure,
  qualityPolicy,
  whyChooseUs,
} from '@/data/company';
import SectionHeading from '@/components/SectionHeading';

export default function AboutPage() {
  const { locale, t } = useLanguage();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col">
      {/* Page Hero Banner */}
      <section className="relative bg-[#05162B] text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs font-bold">
            <span>{t(companyInfo.establishedLabel)}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {locale === 'ar' ? 'من نحن' : 'About Al Wessam Contracting'}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {locale === 'ar'
              ? 'مسيرة تمتد لأكثر من 24 عاماً في قطاع المقاولات العامة وتطوير المواقع التراثية والإنشاءات الحكومية والخاصة بالمملكة العربية السعودية.'
              : 'Over 24 years of contracting excellence across Saudi Arabia, uniting engineering rigor with architectural heritage preservation.'}
          </p>
        </div>
      </section>

      {/* Company Overview & Heritage */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading
              badge={locale === 'ar' ? 'تاريخ وخبرة راسخة' : 'Our Story'}
              title={t(aboutContent.overviewTitle)}
            />
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              {aboutContent.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
            </div>

            {/* Official Corporate Registry Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#F8F9FB] border border-slate-200">
                <div className="text-xs text-slate-500">{locale === 'ar' ? 'سنة التأسيس' : 'Established'}</div>
                <div className="text-lg font-extrabold text-[#0B3A6E] mt-0.5">
                  {companyInfo.establishedHijri} / {companyInfo.establishedGregorian}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F9FB] border border-slate-200">
                <div className="text-xs text-slate-500">{locale === 'ar' ? 'رأس المال المدفوع' : 'Paid-up Capital'}</div>
                <div className="text-lg font-extrabold text-[#0B3A6E] mt-0.5">
                  {t(companyInfo.capital)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F9FB] border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-xs text-slate-500">{locale === 'ar' ? 'الرقم الوطني الموحد' : 'Unified National #'}</div>
                <div className="text-lg font-extrabold text-[#A6111B] mt-0.5" dir="ltr">
                  {companyInfo.unifiedNumber}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="/images/sections/about-engineer.jpg"
                alt={t(companyInfo.name)}
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05162B]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 inset-x-6 text-white space-y-1">
                <div className="text-xs font-bold text-[#DFAF4E]">
                  {t(companyInfo.secondaryMotto)}
                </div>
                <div className="text-lg font-extrabold">
                  {t(companyInfo.regions)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman Message */}
      <section className="py-18 bg-[#F8F9FB] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#05162B] rounded-3xl overflow-hidden shadow-2xl text-white grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 bg-[#082344] p-8 flex flex-col items-center justify-center text-center gap-4 border-b lg:border-b-0 lg:border-e border-white/10">
              <img
                src={chairmanMessage.image}
                alt={t(chairmanMessage.name)}
                className="w-44 h-44 rounded-2xl object-cover border-4 border-[#DFAF4E] shadow-xl"
              />
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  {t(chairmanMessage.name)}
                </h3>
                <p className="text-sm text-[#DFAF4E] font-semibold mt-1">
                  {t(chairmanMessage.role)}
                </p>
              </div>
            </div>
            <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-center space-y-5 relative">
              <Quote className="w-12 h-12 text-[#DFAF4E]/25" />
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {t(chairmanMessage.title)}
              </h2>
              <p className="text-base sm:text-lg text-slate-200 leading-loose">
                {t(chairmanMessage.quote)}
              </p>
              <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
                {t(companyInfo.legalName)} • {t(companyInfo.tagline)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge={locale === 'ar' ? 'البوصلة الاستراتيجية' : 'Strategic Compass'}
            title={locale === 'ar' ? 'الرؤية والرسالة والقيم المؤسسية' : 'Vision, Mission & Core Values'}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0B3A6E] to-[#05162B] text-white space-y-4 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#DFAF4E]">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold">{t(aboutContent.vision.title)}</h3>
              <p className="text-slate-200 leading-relaxed text-base">
                {t(aboutContent.vision.text)}
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#8D0C15] to-[#A6111B] text-white space-y-4 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold">{t(aboutContent.mission.title)}</h3>
              <p className="text-red-50 leading-relaxed text-base">
                {t(aboutContent.mission.text)}
              </p>
            </div>
          </div>

          {/* 5 Core Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {aboutContent.values.map((val, idx) => (
              <div
                key={val.id}
                className="p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200 hover:border-[#0B3A6E] transition-colors space-y-2.5"
              >
                <div className="text-xs font-black text-[#A6111B]" dir="ltr">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-extrabold text-[#05162B]">
                  {t(val.title)}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(val.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Project Execution Methodology */}
      <section className="py-18 bg-[#F8F9FB] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge={locale === 'ar' ? 'منهجية التنفيذ' : 'Execution Framework'}
            title={locale === 'ar' ? 'منهجية العمل في المشاريع' : 'Our 4-Stage Project Delivery Methodology'}
            subtitle={
              locale === 'ar'
                ? 'تعتمد شركة الوسام للمقاولات منهجية تنفيذ متكاملة تدعم الجودة والسلامة والالتزام بالوقت في مختلف نطاقات الأعمال.'
                : 'A disciplined 4-phase delivery lifecycle ensuring engineering quality, occupational safety, and timely handover across every project.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodologyStages.map((stage) => (
              <div
                key={stage.number}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-[#0B3A6E]/20" dir="ltr">
                    {stage.number}
                  </span>
                  <Compass className="w-5 h-5 text-[#A6111B]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#05162B]">
                  {t(stage.title)}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {stage.points[locale].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0B3A6E] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Policy ISO 9001:2015 & Organizational Structure */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Quality Policy Card */}
          <div className="rounded-3xl bg-[#05162B] text-white p-8 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFAF4E]/15 text-[#DFAF4E] text-xs font-bold border border-[#DFAF4E]/30">
                <Award className="w-4 h-4" />
                {qualityPolicy.standard}
              </span>
              <span className="text-xs font-mono text-slate-400" dir="ltr">
                {qualityPolicy.code}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold">
              {locale === 'ar' ? 'سياسة الجودة والسلامة والامتثال' : 'Quality, Safety & Compliance Policy'}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t(qualityPolicy.summary)}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200 pt-2">
              {qualityPolicy.commitments[locale].map((c, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#DFAF4E] hover:text-white transition-colors"
              >
                <span>{locale === 'ar' ? 'استعرض الشهادات الرسمية' : 'Inspect Official Certificates'}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Organizational Structure Card */}
          <div className="rounded-3xl bg-[#F8F9FB] border border-slate-200 p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#0B3A6E] text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#05162B]">
                  {locale === 'ar' ? 'الهيكل التنظيمي للشركة' : 'Organizational Structure'}
                </h3>
                <p className="text-xs text-slate-500">
                  {locale === 'ar'
                    ? 'هيكل إداري منظم يعزز كفاءة الأداء ووضوح المسؤوليات'
                    : 'Clear corporate governance ensuring operational efficiency and accountability'}
                </p>
              </div>
            </div>

            {/* Visual Org Chart */}
            <div className="space-y-5 pt-2">
              <div className="flex justify-center">
                <div className="px-8 py-3.5 rounded-xl bg-[#05162B] text-white font-extrabold text-sm shadow-md border-b-4 border-[#A6111B]">
                  {t(orgStructure.ceo)}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {orgStructure.departments.map((dept, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-2.5"
                  >
                    <div className="flex items-center gap-2 font-bold text-sm text-[#0B3A6E]">
                      <Building2 className="w-4 h-4 text-[#A6111B]" />
                      <span>{t(dept.name)}</span>
                    </div>
                    {dept.sub.length > 0 && (
                      <div className="ps-4 border-s-2 border-[#0B3A6E]/20 space-y-1.5">
                        {dept.sub.map((s, j) => (
                          <div key={j} className="text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg">
                            {t(s)}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Summary Banner */}
      <section className="py-16 bg-[#F8F9FB] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            badge={locale === 'ar' ? 'شريكك الموثوق' : 'Why Al Wessam'}
            title={t(whyChooseUs.title)}
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseUs.pillars.slice(0, 3).map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2.5">
                <h3 className="text-base font-extrabold text-[#05162B]">{t(item.title)}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{t(item.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
