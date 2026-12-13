'use client';

import React, { useState, useMemo } from 'react';
import { Search, FileSpreadsheet, ShieldCheck, Building2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  ongoingProjects,
  executedProjects,
  etimadContracts,
  type ProjectCategory,
} from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import SectionHeading from '@/components/SectionHeading';

const categoryFilters: { id: 'all' | ProjectCategory; label: { ar: string; en: string } }[] = [
  { id: 'all', label: { ar: 'جميع المشاريع المنفذة', en: 'All Executed' } },
  { id: 'heritage', label: { ar: 'تطوير المواقع التراثية والحجر', en: 'Heritage & Stone' } },
  { id: 'buildings', label: { ar: 'المباني والمجمعات', en: 'Buildings & Retail' } },
  { id: 'parks', label: { ar: 'الحدائق والمنتزهات', en: 'Parks & Overlooks' } },
  { id: 'beautification', label: { ar: 'معالجة التشوه البصري', en: 'Beautification' } },
  { id: 'infrastructure', label: { ar: 'البنية التحتية والسيول', en: 'Infrastructure' } },
];

export default function ProjectsPage() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const filteredExecuted = useMemo(() => {
    const q = query.trim().toLowerCase();
    return executedProjects.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.ar.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.location.ar.toLowerCase().includes(q) ||
        p.location.en.toLowerCase().includes(q) ||
        p.client.ar.toLowerCase().includes(q) ||
        p.client.en.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="relative bg-[#05162B] text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs font-bold">
            <span>{locale === 'ar' ? 'سجل الإنجازات والمشاريع الجارية' : 'Active & Delivered Portfolio'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {locale === 'ar' ? 'معرض مشاريع شركة الوسام للمقاولات' : 'Projects Portfolio'}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {locale === 'ar'
              ? 'استعرض مشاريعنا الجارية قيد التنفيذ بنسب الإنجاز الفعلية، إلى جانب كتالوج مشاريعنا المنفذة بالصور الحقيقية وسجل عقود منصة اعتماد الحكومية.'
              : 'Explore our active construction projects with real-time progress indicators alongside our verified portfolio of executed municipal, heritage, and commercial works.'}
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION A: ONGOING FEATURED PROJECTS (IN PROGRESS ONLY!)          */}
      {/* ================================================================= */}
      <section className="py-18 bg-[#F8F9FB] bg-blueprint-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge={locale === 'ar' ? 'الحالة: قيد التنفيذ الميداني' : 'Status: In Progress'}
            title={
              locale === 'ar'
                ? 'المشاريع الجارية قيد التنفيذ'
                : 'Ongoing Featured Projects'
            }
            subtitle={
              locale === 'ar'
                ? 'مشاريع حالية قيد التنفيذ الميداني — يتم تحديث نسب الإنجاز ومراحل التنفيذ بدقة وشفافية.'
                : 'Active developments currently under construction — displayed with verified completion progress and milestone stages.'
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {ongoingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="ongoing" />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION B: EXECUTED PROJECTS CATALOG WITH REAL PHOTOGRAPHY        */}
      {/* ================================================================= */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge={locale === 'ar' ? 'كتالوج المشاريع المنفّذة (+70 مشروعاً أهلياً و+22 مشروعاً رسمياً)' : 'Delivered Catalog (70+ Private & 22+ Official Projects)'}
            title={locale === 'ar' ? 'أبرز المشاريع المنفّذة بالصور الميدانية' : 'Executed Projects Catalog'}
            subtitle={
              locale === 'ar'
                ? 'جميع الصور التالية التُقطت من مواقع مشاريع شركة الوسام للمقاولات المنفّذة فعلياً وفق الملف التعريفي الرسمي.'
                : 'Authentic site photography from projects officially executed by Al Wessam Contracting Company across Al-Baha and Asir.'
            }
          />

          {/* Interactive Filters & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F8F9FB] p-4 rounded-2xl border border-slate-200">
            <div className="flex flex-wrap gap-2">
              {categoryFilters.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0B3A6E] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B3A6E]'
                  }`}
                >
                  {t(cat.label)}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === 'ar' ? 'ابحث باسم المشروع أو المدينة...' : 'Search project, city, or client...'}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E]"
              />
            </div>
          </div>

          {/* Results Grid */}
          {filteredExecuted.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExecuted.map((project) => (
                <ProjectCard key={project.slug} project={project} variant="executed" />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <Building2 className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-slate-700 font-bold">
                {locale === 'ar' ? 'لم يتم العثور على مشاريع مطابقة لبحثك' : 'No matching projects found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setQuery('');
                }}
                className="text-sm font-bold text-[#0B3A6E] underline cursor-pointer"
              >
                {locale === 'ar' ? 'إعادة عرض جميع المشاريع' : 'Reset Filters'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION C: OFFICIAL ETIMAD PLATFORM GOVERNMENT CONTRACTS TABLE    */}
      {/* ================================================================= */}
      <section className="py-18 bg-[#F8F9FB] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              badge={locale === 'ar' ? 'منصة اعتماد الحكومية — Etimad Platform' : 'Saudi Government Etimad Platform'}
              title={
                locale === 'ar'
                  ? 'قائمة عقود ومشاريع الشركة على منصة اعتماد'
                  : 'Verified Government Contracts on Etimad'
              }
              subtitle={
                locale === 'ar'
                  ? 'سجل موثق يضم 14 عقداً وتعميداً حكومياً معتمداً على منصة اعتماد الوطنية بقيمة إجمالية 17,285,361.56 ريال سعودي.'
                  : 'A verified register of 14 official Saudi government contracts on the Etimad platform totaling SAR 17,285,361.56.'
              }
            />
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{locale === 'ar' ? 'إجمالي العقود: 17,285,361.56 ريال' : 'Total Value: SAR 17,285,361.56'}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start border-collapse">
                <thead>
                  <tr className="bg-[#05162B] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-4 text-start font-bold">#</th>
                    <th className="py-4 px-4 text-start font-bold">
                      {locale === 'ar' ? 'اسم العقد / التعميد' : 'Contract / Project Title'}
                    </th>
                    <th className="py-4 px-4 text-start font-bold">
                      {locale === 'ar' ? 'رقم العقد' : 'Contract #'}
                    </th>
                    <th className="py-4 px-4 text-start font-bold">
                      {locale === 'ar' ? 'تاريخ البداية (هـ)' : 'Start Date (AH)'}
                    </th>
                    <th className="py-4 px-4 text-start font-bold">
                      {locale === 'ar' ? 'قيمة العقد (ريال)' : 'Value (SAR)'}
                    </th>
                    <th className="py-4 px-4 text-start font-bold">
                      {locale === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {etimadContracts.map((c) => (
                    <tr key={c.no} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#0B3A6E]" dir="ltr">
                        {String(c.no).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 min-w-[260px]">
                        {t(c.title)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600" dir="ltr">
                        {c.contractNumber}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600" dir="ltr">
                        {c.startDateHijri}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#05162B] whitespace-nowrap" dir="ltr">
                        {c.valueSar} SAR
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                          <FileSpreadsheet className="w-3 h-3" />
                          {t(c.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
