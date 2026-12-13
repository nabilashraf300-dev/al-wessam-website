'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, MessageCircle, ShieldCheck, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { companyInfo } from '@/data/company';

export default function Footer() {
  const { locale, t } = useLanguage();
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const quickLinks = [
    { href: '/', label: { ar: 'الرئيسية', en: 'Home' } },
    { href: '/about', label: { ar: 'من نحن', en: 'About Us' } },
    { href: '/services', label: { ar: 'خدماتنا وأنشطتنا', en: 'Our Services' } },
    { href: '/projects', label: { ar: 'معرض المشاريع', en: 'Projects Portfolio' } },
    { href: '/certifications', label: { ar: 'الشهادات والوثائق', en: 'Certifications' } },
    { href: '/contact', label: { ar: 'تواصل معنا', en: 'Contact Us' } },
  ];

  const featuredServices = [
    { ar: 'مشاريع المباني والإنشاءات', en: 'Buildings & Construction' },
    { ar: 'تطوير المواقع التراثية', en: 'Heritage Site Development' },
    { ar: 'الحدائق والمنتزهات', en: 'Parks & Landscaping' },
    { ar: 'أعمال التكسية الحجرية', en: 'Natural Stone Cladding' },
    { ar: 'معالجة التشوه البصري', en: 'Visual Distortion Remediation' },
    { ar: 'البنية التحتية وصيانة المرافق', en: 'Infrastructure & Facility O&M' },
  ];

  return (
    <footer className="bg-[#05162B] text-slate-300 border-t-4 border-[#A6111B]">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="inline-block bg-white rounded-xl px-4 py-2.5 shadow-md">
              <img
                src="/images/brand/logo.png"
                alt={t(companyInfo.name)}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm font-bold text-[#DFAF4E]">
              {t(companyInfo.tagline)}
            </p>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              {locale === 'ar'
                ? 'شركة وطنية سعودية متخصصة في المقاولات العامة، المباني، البنية التحتية، وتطوير المواقع التراثية والحدائق منذ عام 1423 هـ.'
                : 'A Saudi national contracting company specializing in general contracting, buildings, infrastructure, parks, and heritage restoration since 1423 AH.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10">
                ISO 9001:2015
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10">
                {locale === 'ar' ? `الرقم الموحد: ${companyInfo.unifiedNumber}` : `Unified #: ${companyInfo.unifiedNumber}`}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#A6111B]" />
              {locale === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#DFAF4E] transition-colors"
                  >
                    <ArrowIcon className="w-3.5 h-3.5 text-[#1B75BC]" />
                    <span>{t(link.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DFAF4E]" />
              {locale === 'ar' ? 'نطاق خدماتنا' : 'Core Sectors'}
            </h3>
            <ul className="space-y-3 text-sm">
              {featuredServices.map((srv, idx) => (
                <li key={idx}>
                  <Link
                    href="/services"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {t(srv)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1B75BC]" />
              {locale === 'ar' ? 'معلومات التواصل' : 'Contact Details'}
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#DFAF4E] shrink-0 mt-1" />
                <div>
                  <div className="text-white font-medium mb-0.5">{t(companyInfo.regions)}</div>
                  <div className="text-xs text-slate-400 leading-relaxed">{t(companyInfo.headquarters)}</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#DFAF4E] shrink-0" />
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="hover:text-white transition-colors font-semibold"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#DFAF4E] shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#DFAF4E] shrink-0" />
                <span className="text-xs text-slate-400">{t(companyInfo.workingHours)}</span>
              </li>
            </ul>

            <a
              href={companyInfo.whatsappUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors w-full justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{locale === 'ar' ? 'تواصل مباشر عبر واتساب' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#030F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#DFAF4E]" />
            <span>
              {locale === 'ar'
                ? `© ${new Date().getFullYear()} شركة الوسام للمقاولات (ACC). جميع الحقوق محفوظة.`
                : `© ${new Date().getFullYear()} Al Wessam Contracting Company (ACC). All Rights Reserved.`}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>{locale === 'ar' ? `عضوية الهيئة السعودية للمقاولين: ${companyInfo.scaMembership}` : `SCA Membership: ${companyInfo.scaMembership}`}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{locale === 'ar' ? 'المملكة العربية السعودية' : 'Kingdom of Saudi Arabia'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
