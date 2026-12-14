'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  HardHat,
  Landmark,
  Trees,
  Layers,
  Sparkles,
  Route,
  Wrench,
  ShieldCheck,
  Award,
  Users,
  Clock,
  FileCheck2,
  Phone,
  MessageCircle,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  companyInfo,
  heroContent,
  companyStats,
  aboutContent,
  chairmanMessage,
  whyChooseUs,
} from '@/data/company';
import { coreServices } from '@/data/services';
import { ongoingProjects, executedProjects } from '@/data/projects';
import { certificates } from '@/data/certifications';
import ProjectCard from '@/components/ProjectCard';
import SectionHeading from '@/components/SectionHeading';
import FaqSection from '@/components/FaqSection';

const serviceIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  hardHat: HardHat,
  landmark: Landmark,
  trees: Trees,
  layers: Layers,
  sparkles: Sparkles,
  route: Route,
  wrench: Wrench,
};

const whyIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  award: Award,
  landmark: Landmark,
  users: Users,
  clock: Clock,
  fileCheck: FileCheck2,
};

export default function HomePage() {
  const { locale, t } = useLanguage();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const featuredExecuted = executedProjects.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* ================================================================= */}
      {/* 1. EXECUTIVE HERO SECTION                                         */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-[#05162B] text-white">
        {/* Background visual layer with official construction photo & deep navy gradient */}
        <div className="absolute inset-0">
          <img
            src="/images/sections/cover-hero.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#05162B]/95 via-[#082344]/90 to-[#0B3A6E]/80" />
          <div className="absolute inset-0 bg-blueprint-grid opacity-55" />
          {/* Architectural diagonal brand accent */}
          <div className="hidden lg:block absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#A6111B]/20 blur-3xl" />
          <div className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1B75BC]/25 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs sm:text-sm font-bold backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{t(heroContent.badge)}</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-sky-300">
                  {t(companyInfo.name)} • {companyInfo.acronym}
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight text-white">
                  {t(companyInfo.tagline)}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
                {t(heroContent.subtitle)}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#A6111B] hover:bg-[#8D0C15] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#A6111B]/30 transition-all"
                >
                  <span>{t(heroContent.primaryCta)}</span>
                  <ArrowIcon className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#05162B] hover:bg-slate-100 font-bold text-sm sm:text-base shadow-lg transition-all"
                >
                  <span>{t(heroContent.secondaryCta)}</span>
                </Link>
                <a
                  href={companyInfo.whatsappUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span>{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-300 border-t border-white/10">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {locale === 'ar' ? 'تصنيف الدرجة 4 و 5 حكومياً' : 'Grade 4 & 5 Government Classified'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {locale === 'ar' ? 'نظام الجودة ISO 9001:2015' : 'ISO 9001:2015 QMS'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {locale === 'ar' ? 'نطاقات بلاتيني (0 إصابات عمل)' : 'Platinum Nitaqat • 0 Injuries'}
                </span>
              </div>
            </motion.div>

            {/* Right Visual Executive Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md p-3 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src="/images/projects/01-al-hidn-1.jpg"
                    alt={locale === 'ar' ? 'مشروع تطوير قرية الحضن التراثية — شركة الوسام للمقاولات' : 'Al-Hidn Heritage Village Project by Al Wessam Contracting'}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05162B]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#DFAF4E]">
                        {locale === 'ar' ? 'من أبرز مشاريعنا التراثية المنفذة' : 'Signature Heritage Delivery'}
                      </span>
                      <p className="text-sm sm:text-base font-bold text-white">
                        {locale === 'ar' ? 'تطوير قرية الحضن — أمانة عسير' : 'Al-Hidn Heritage Village — Asir'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mini Brand & Quick Stats Strip */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#05162B]/80 border border-white/10 p-3.5">
                    <div className="text-xs text-slate-400">
                      {locale === 'ar' ? 'مشاريع جارية حالياً' : 'Active Ongoing'}
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {locale === 'ar' ? 'فندق بني هلال (98%)' : 'Bani Hilal Hotel (98%)'}
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full w-[98%] bg-gradient-to-r from-[#DFAF4E] to-emerald-400 rounded-full" />
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#05162B]/80 border border-white/10 p-3.5">
                    <div className="text-xs text-slate-400">
                      {locale === 'ar' ? 'قيد التنفيذ بالمندق' : 'In Progress • Al Mindak'}
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {locale === 'ar' ? 'سكوير الخيالية (40%)' : 'Square Al Khayaliyah (40%)'}
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full w-[40%] bg-gradient-to-r from-[#A6111B] to-[#DFAF4E] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. VERIFIED COMPANY STATISTICS STRIP                              */}
      {/* ================================================================= */}
      <section className="relative z-10 -mt-6 sm:-mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-200/80 grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-slate-200">
          {companyStats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 text-center space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-[#0B3A6E]" dir="ltr">
                {stat.value}
                {stat.suffix[locale] && (
                  <span className="text-base font-bold text-[#A6111B] ms-1">
                    {stat.suffix[locale]}
                  </span>
                )}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#05162B]">
                {t(stat.label)}
              </div>
              <div className="text-[11px] text-slate-500">
                {t(stat.sub)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. COMPANY INTRODUCTION & CHAIRMAN HIGHLIGHT                      */}
      {/* ================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                badge={locale === 'ar' ? 'نبذة عن الشركة' : 'Who We Are'}
                title={t(aboutContent.overviewTitle)}
              />
              <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                <p>{t(aboutContent.paragraphs[0])}</p>
                <p>{t(aboutContent.paragraphs[1])}</p>
              </div>

              {/* Mini Vision & Mission Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F8F9FB] border border-slate-200/80">
                  <div className="text-xs font-extrabold text-[#A6111B] uppercase mb-1">
                    {t(aboutContent.vision.title)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {t(aboutContent.vision.text)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F9FB] border border-slate-200/80">
                  <div className="text-xs font-extrabold text-[#0B3A6E] uppercase mb-1">
                    {t(aboutContent.mission.title)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {t(aboutContent.mission.text)}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B3A6E] hover:bg-[#082344] text-white text-sm font-bold transition-colors"
                >
                  <span>{locale === 'ar' ? 'اقرأ المزيد عن تاريخنا ومنهجيتنا' : 'Explore Our History & Methodology'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Chairman Executive Quote Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-[#05162B] text-white p-7 sm:p-9 shadow-2xl overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-blueprint-grid opacity-40 pointer-events-none" />
                <div className="relative space-y-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={chairmanMessage.image}
                      alt={t(chairmanMessage.name)}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-[#DFAF4E] shadow-lg shrink-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#DFAF4E]">
                        {t(chairmanMessage.title)}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                        {t(chairmanMessage.name)}
                      </h3>
                      <p className="text-xs text-slate-300">{t(chairmanMessage.role)}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <Quote className="w-8 h-8 text-[#DFAF4E]/30 mb-2" />
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {t(chairmanMessage.quote)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                    <span>{t(companyInfo.heritageMotto)}</span>
                    <span className="font-bold text-[#DFAF4E]">{t(companyInfo.establishedLabel)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. ACTIVE ONGOING PROJECTS SPOTLIGHT (98% & 40% IN PROGRESS)      */}
      {/* ================================================================= */}
      <section className="py-20 bg-[#F8F9FB] bg-blueprint-light border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              badge={locale === 'ar' ? 'مشاريع جارية حالياً' : 'Active Developments'}
              title={
                locale === 'ar'
                  ? 'مشاريعنا قيد التنفيذ الميداني'
                  : 'Featured Projects Currently In Progress'
              }
              subtitle={
                locale === 'ar'
                  ? 'نتابع تنفيذ مشاريعنا الحالية بشفافية كاملة ونسب إنجاز فعلية ومحدثة وفق الجداول الزمنية المعتمدة.'
                  : 'Real-time milestone transparency across our active construction sites, delivered to approved schedules and quality codes.'
              }
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3A6E] hover:text-[#A6111B] transition-colors shrink-0"
            >
              <span>{locale === 'ar' ? 'عرض كافة المشاريع' : 'View Full Portfolio'}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {ongoingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="ongoing" />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. CORE SERVICES SECTION                                          */}
      {/* ================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              badge={locale === 'ar' ? 'نطاق الخدمات والأنشطة' : 'Our Capabilities'}
              title={
                locale === 'ar'
                  ? 'خدمات هندسية وإنشائية متكاملة'
                  : 'Comprehensive Contracting & Engineering Services'
              }
              subtitle={
                locale === 'ar'
                  ? 'نغطي 8 قطاعات رئيسية في المقاولات العامة، التطوير التراثي، الحدائق، والبنية التحتية إلى جانب 9 أنشطة فنية متخصصة.'
                  : 'Spanning 8 core sectors across general contracting, heritage restoration, landscaping, and infrastructure alongside 9 specialized geotechnical and technical disciplines.'
              }
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0B3A6E] text-[#0B3A6E] hover:bg-[#0B3A6E] hover:text-white text-sm font-bold transition-colors shrink-0"
            >
              <span>{locale === 'ar' ? 'كافة الخدمات والأنشطة' : 'All Services & Activities'}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreServices.map((srv) => {
              const Icon = serviceIconMap[srv.icon] || Building2;
              return (
                <Link
                  key={srv.id}
                  href={`/services#${srv.id}`}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#0B3A6E]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0B3A6E]/8 text-[#0B3A6E] group-hover:bg-[#0B3A6E] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#05162B] group-hover:text-[#0B3A6E] transition-colors">
                      {t(srv.title)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {t(srv.description)}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#A6111B]">
                    <span>{locale === 'ar' ? 'استكشف التفاصيل' : 'Explore Scope'}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. EXECUTED PROJECTS SHOWCASE (REAL SITE PHOTOGRAPHY)             */}
      {/* ================================================================= */}
      <section className="py-20 bg-[#F8F9FB] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              badge={locale === 'ar' ? 'سجل الإنجازات الموثقة' : 'Delivered Portfolio'}
              title={
                locale === 'ar'
                  ? 'نماذج من أبرز مشاريعنا المنفّذة'
                  : 'Landmark Executed Projects'
              }
              subtitle={
                locale === 'ar'
                  ? 'صور حقيقية من مواقع مشاريعنا المنفّذة لصالح أمانات الباحة وعسير والوزارات والقطاع التجاري.'
                  : 'Authentic site photography from projects delivered for Al-Baha and Asir Municipalities, Saudi Ministries, and leading commercial partners.'
              }
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B3A6E] hover:bg-[#082344] text-white text-sm font-bold transition-colors shrink-0"
            >
              <span>{locale === 'ar' ? 'تصفح جميع المشاريع وعقود اعتماد' : 'Browse All Projects & Etimad Contracts'}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredExecuted.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="executed" />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. WHY CHOOSE AL WESSAM                                           */}
      {/* ================================================================= */}
      <section className="py-20 bg-[#05162B] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-45 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge={locale === 'ar' ? 'أسرار تميزنا' : 'Our Competitive Edge'}
            title={t(whyChooseUs.title)}
            subtitle={t(whyChooseUs.subtitle)}
            align="center"
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.pillars.map((item, idx) => {
              const Icon = whyIconMap[item.icon] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/5 border border-white/10 hover:border-[#DFAF4E]/50 p-6 space-y-3.5 transition-all hover:bg-white/[0.08]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#DFAF4E]/15 text-[#DFAF4E] flex items-center justify-center border border-[#DFAF4E]/30">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {t(item.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. OFFICIAL CERTIFICATIONS & CREDENTIALS PREVIEW                  */}
      {/* ================================================================= */}
      <section className="py-18 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              badge={locale === 'ar' ? 'الشهادات والأوراق النظامية' : 'Verified Credentials'}
              title={
                locale === 'ar'
                  ? 'اعتمادات رسمية وشهادات حكومية سارية'
                  : 'Official Saudi Accreditations & Compliance'
              }
            />
            <Link
              href="/certifications"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3A6E] hover:text-[#A6111B] transition-colors shrink-0"
            >
              <span>{locale === 'ar' ? `عرض جميع الشهادات (${certificates.length})` : `View All ${certificates.length} Certificates`}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certificates.slice(0, 4).map((cert) => (
              <Link
                key={cert.id}
                href="/certifications"
                className="group p-5 rounded-2xl bg-[#F8F9FB] border border-slate-200 hover:border-[#0B3A6E] hover:bg-white hover:shadow-md transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0B3A6E]/10 text-[#0B3A6E]">
                    {t(cert.categoryLabel)}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="text-sm font-extrabold text-[#05162B] group-hover:text-[#0B3A6E]">
                  {t(cert.title)}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(cert.highlight)}
                </p>
                <div className="text-[11px] font-semibold text-emerald-700 pt-1">
                  {t(cert.validUntil)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8.5 FREQUENTLY ASKED QUESTIONS (SEO RICH SNIPPET + USER CLARITY)  */}
      {/* ================================================================= */}
      <FaqSection />

      {/* ================================================================= */}
      {/* 9. EXECUTIVE CONTACT & INQUIRY CTA BANNER                         */}
      {/* ================================================================= */}
      <section className="py-16 bg-gradient-to-r from-[#0B3A6E] via-[#082344] to-[#8D0C15] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2.5 text-center lg:text-start max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black">
              {locale === 'ar'
                ? 'هل لديك مشروع إنشائي أو مناقصة حكومية أو تطوير موقع تراثي؟'
                : 'Planning a Construction, Heritage, or Government Project?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              {locale === 'ar'
                ? 'فريقنا الهندسي في الرياض وأبها والباحة جاهز لدراسة مشروعك وتقديم عرض فني ومالي متكامل.'
                : 'Our engineering teams across Riyadh, Abha, and Al-Baha are ready to evaluate your scope and deliver a complete technical proposal.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#05162B] hover:bg-slate-100 font-bold text-sm shadow-lg transition-all"
            >
              <span>{locale === 'ar' ? 'أرسل طلب عرض سعر' : 'Request a Proposal'}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
              dir="ltr"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all"
            >
              <Phone className="w-4 h-4 text-[#DFAF4E]" />
              <span>{companyInfo.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
