'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  MapPin,
  Building2,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  HardHat,
  Phone,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { allProjects } from '@/data/projects';
import { companyInfo } from '@/data/company';
import ProgressRing from '@/components/ProgressRing';
import ProjectCard from '@/components/ProjectCard';

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const project = allProjects.find((p) => p.slug === params?.slug);
  const [selectedImg, setSelectedImg] = useState(0);

  if (!project) {
    notFound();
  }

  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const isOngoing = project.status === 'in-progress';
  const related = allProjects
    .filter((p) => p.slug !== project.slug && (p.category === project.category || p.status === project.status))
    .slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Top Dark Header */}
      <section className="relative bg-[#05162B] text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-[#DFAF4E] transition-colors"
          >
            <BackArrow className="w-4 h-4" />
            <span>{locale === 'ar' ? 'العودة إلى معرض المشاريع' : 'Back to Projects Portfolio'}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-sky-300">
                  {t(project.categoryLabel)}
                </span>
                {isOngoing ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-[#DFAF4E] text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    {locale === 'ar' ? `قيد التنفيذ — ${project.completion}%` : `In Progress — ${project.completion}%`}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {locale === 'ar' ? 'مشروع منفّذ ومسلّم' : 'Executed & Delivered'}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight">
                {t(project.title)}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300 pt-1">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#DFAF4E]" />
                  {t(project.location)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-300" />
                  {t(project.client)}
                </span>
              </div>
            </div>

            {isOngoing && (
              <div className="bg-white/5 border border-white/15 rounded-2xl p-5 flex items-center gap-5 shrink-0 backdrop-blur-sm">
                <ProgressRing
                  percentage={project.completion}
                  size={100}
                  strokeWidth={8}
                  accent={project.completion >= 90 ? 'gold' : 'navy'}
                  label={locale === 'ar' ? 'نسبة الإنجاز' : 'Progress'}
                />
                <div className="space-y-1">
                  <div className="text-xs text-slate-400">
                    {locale === 'ar' ? 'حالة المشروع' : 'Project Status'}
                  </div>
                  <div className="text-base font-extrabold text-[#DFAF4E]">
                    {locale === 'ar' ? 'قيد التنفيذ الميداني' : 'In Progress'}
                  </div>
                  <div className="text-xs text-slate-300">
                    {locale === 'ar'
                      ? `متبقي ${100 - project.completion}% للاستكمال`
                      : `${100 - project.completion}% remaining`}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery or Ongoing Progress Visual */}
          <div className="lg:col-span-7 space-y-6">
            {project.images.length > 0 ? (
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-lg aspect-[16/10]">
                  <img
                    src={project.images[selectedImg] || project.images[0]}
                    alt={t(project.title)}
                    className="w-full h-full object-cover"
                  />
                </div>
                {project.images.length > 1 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {project.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImg(idx)}
                        className={`rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                          selectedImg === idx
                            ? 'border-[#A6111B] ring-2 ring-[#A6111B]/25'
                            : 'border-slate-200 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Clean Architectural Progress Tracker for Ongoing Projects (no invented photos!) */
              <div className="rounded-3xl bg-gradient-to-br from-[#061A33] via-[#0B3A6E] to-[#082344] text-white p-8 sm:p-10 border border-slate-200 shadow-xl relative overflow-hidden space-y-6">
                <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#DFAF4E]">
                      <HardHat className="w-4 h-4" />
                      <span>
                        {locale === 'ar' ? 'تقرير متابعة الإنجاز الميداني' : 'Live Field Progress Tracker'}
                      </span>
                    </div>
                    <span className="text-2xl font-black text-white" dir="ltr">
                      {project.completion}%
                    </span>
                  </div>

                  {/* Detailed Progress Bar */}
                  <div className="space-y-2">
                    <div className="h-4 w-full rounded-full bg-white/15 overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#A6111B] via-[#DFAF4E] to-emerald-400"
                        style={{ width: `${project.completion}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-300" dir="ltr">
                      <span>0%</span>
                      <span>25%</span>
                      <span>50%</span>
                      <span>75%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Milestones Checklist */}
                  {project.milestones && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-bold text-slate-200">
                        {locale === 'ar' ? 'مراحل التنفيذ المعتمدة:' : 'Execution Milestones:'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.milestones.map((m, idx) => (
                          <div
                            key={idx}
                            className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                              m.done
                                ? 'bg-emerald-500/15 border-emerald-400/30 text-white'
                                : 'bg-amber-500/15 border-amber-400/30 text-amber-100'
                            }`}
                          >
                            {m.done ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            ) : (
                              <Clock className="w-5 h-5 text-[#DFAF4E] shrink-0" />
                            )}
                            <span className="text-xs sm:text-sm font-semibold">{t(m.label)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.purpose && (
                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-sm text-slate-100 leading-relaxed">
                      <span className="font-bold text-[#DFAF4E] me-2">
                        {locale === 'ar' ? 'هدف المشروع:' : 'Project Purpose:'}
                      </span>
                      {t(project.purpose)}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Overview & Scope */}
            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-extrabold text-[#05162B]">
                {locale === 'ar' ? 'وصف المشروع ونطاق الأعمال' : 'Project Overview & Scope of Work'}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {t(project.summary)}
              </p>

              <div className="bg-[#F8F9FB] rounded-2xl p-6 border border-slate-200 space-y-3">
                <h3 className="text-base font-extrabold text-[#0B3A6E]">
                  {locale === 'ar' ? 'أبرز بنود ونطاق التنفيذ:' : 'Key Scope Deliverables:'}
                </h3>
                <ul className="space-y-2.5">
                  {project.scope[locale].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0B3A6E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar Fact Sheet & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F9FB] rounded-2xl p-6 border border-slate-200 space-y-4">
              <h3 className="text-lg font-extrabold text-[#05162B] border-b border-slate-200 pb-3">
                {locale === 'ar' ? 'بطاقة بيانات المشروع' : 'Project Fact Sheet'}
              </h3>
              <dl className="space-y-3.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">{locale === 'ar' ? 'الجهة / القطاع' : 'Client / Sector'}</dt>
                  <dd className="font-bold text-[#05162B] text-end">{t(project.client)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">{locale === 'ar' ? 'الموقع' : 'Location'}</dt>
                  <dd className="font-bold text-[#05162B] text-end">{t(project.location)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">{locale === 'ar' ? 'التصنيف' : 'Category'}</dt>
                  <dd className="font-bold text-[#0B3A6E] text-end">{t(project.categoryLabel)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">{locale === 'ar' ? 'الحالة' : 'Status'}</dt>
                  <dd className={`font-bold text-end ${isOngoing ? 'text-amber-700' : 'text-emerald-700'}`}>
                    {isOngoing
                      ? locale === 'ar'
                        ? `قيد التنفيذ (${project.completion}%)`
                        : `In Progress (${project.completion}%)`
                      : locale === 'ar'
                      ? 'منفّذ ومسلّم (100%)'
                      : 'Executed & Delivered (100%)'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct Inquiry Box */}
            <div className="bg-[#05162B] text-white rounded-2xl p-6 space-y-4 shadow-xl">
              <h3 className="text-lg font-extrabold">
                {locale === 'ar' ? 'هل تخطط لمشروع مماثل؟' : 'Planning a Similar Project?'}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {locale === 'ar'
                  ? 'تواصل مع الفريق الهندسي لشركة الوسام للمقاولات لمناقشة متطلبات مشروعك والحصول على دراسة فنية وعرض سعر.'
                  : 'Connect with Al Wessam Contracting’s engineering team to review your project requirements and request a technical proposal.'}
              </p>
              <div className="space-y-2.5 pt-1">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#A6111B] hover:bg-[#8D0C15] text-white font-bold text-sm transition-colors"
                >
                  <span>{locale === 'ar' ? 'اطلب استشارة وعرض سعر' : 'Request Consultation & Quote'}</span>
                </Link>
                <a
                  href={companyInfo.whatsappUrl(
                    locale,
                    locale === 'ar'
                      ? `السلام عليكم، أستفسر بخصوص مشروع: ${project.title.ar}`
                      : `Hello, I am inquiring regarding project: ${project.title.en}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{locale === 'ar' ? 'استفسار فوري عبر واتساب' : 'WhatsApp Direct Inquiry'}</span>
                </a>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#DFAF4E]" />
                  <span>{companyInfo.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F8F9FB] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="text-2xl font-extrabold text-[#05162B]">
              {locale === 'ar' ? 'مشاريع أخرى ذات صلة' : 'Related Projects'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
