'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Globe, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { companyInfo } from '@/data/company';

const navLinks = [
  { href: '/', label: { ar: 'الرئيسية', en: 'Home' } },
  { href: '/about', label: { ar: 'من نحن', en: 'About Us' } },
  { href: '/services', label: { ar: 'خدماتنا', en: 'Services' } },
  { href: '/projects', label: { ar: 'مشاريعنا', en: 'Projects' } },
  { href: '/certifications', label: { ar: 'الشهادات والاعتمادات', en: 'Certifications' } },
  { href: '/contact', label: { ar: 'تواصل معنا', en: 'Contact Us' } },
];

export default function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Executive Top Utility Bar */}
      <div className="bg-[#05162B] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 truncate">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#DFAF4E] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              {locale === 'ar'
                ? 'تأسست عام 1423 هـ • مصنفة حكومياً ومعتمدة في منصة اعتماد'
                : 'Est. 1423 AH • Government Classified & Etimad Verified'}
            </span>
            <span className="text-slate-300 truncate">
              {t(companyInfo.regions)}
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-medium"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-[#DFAF4E]" />
              <span>{companyInfo.phone}</span>
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="hidden sm:inline-block hover:text-white transition-colors"
              dir="ltr"
            >
              {companyInfo.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 border-b border-slate-200/80'
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group focus:outline-none">
            <img
              src="/images/brand/logo.png"
              alt={t(companyInfo.name)}
              className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#0B3A6E] bg-[#0B3A6E]/5'
                      : 'text-slate-700 hover:text-[#0B3A6E] hover:bg-slate-50'
                  }`}
                >
                  {t(item.label)}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-[#A6111B] rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions: Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-slate-700 hover:border-[#0B3A6E] hover:text-[#0B3A6E] text-sm font-semibold transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#125B9A]" />
              <span>{locale === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <a
              href={companyInfo.whatsappUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B3A6E] hover:bg-[#082344] text-white text-sm font-semibold shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#DFAF4E]" />
              <span>{locale === 'ar' ? 'اطلب استشارة' : 'Get a Quote'}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#0B3A6E]"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl">
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#0B3A6E] text-white'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
              <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#0B3A6E] text-[#0B3A6E] font-semibold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>{locale === 'ar' ? 'اتصل بنا' : 'Call Us'}</span>
                </a>
                <a
                  href={companyInfo.whatsappUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
