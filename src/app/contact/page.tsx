'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Building2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { companyInfo } from '@/data/company';
import ContactForm from '@/components/ContactForm';
import SectionHeading from '@/components/SectionHeading';

export default function ContactPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="relative bg-[#05162B] text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFAF4E] text-xs font-bold">
            <span>{t(companyInfo.regions)}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {locale === 'ar' ? 'تواصل معنا' : 'Contact Al Wessam Contracting'}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {locale === 'ar'
              ? 'يسعدنا استقبال استفساراتكم وطلبات عروض الأسعار ودعوات المناقصات الحكومية والخاصة عبر النموذج الرسمي أو القنوات المباشرة.'
              : 'Reach our engineering and project management team for tenders, technical consultations, and construction proposals across Saudi Arabia.'}
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-18 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left/Start: Contact Information & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              badge={locale === 'ar' ? 'قنوات التواصل الرسمية' : 'Official Channels'}
              title={locale === 'ar' ? 'نحن هنا لخدمتكم' : 'Direct Corporate Contacts'}
            />

            <div className="space-y-4">
              {/* Phone */}
              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0B3A6E] shadow-sm transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B3A6E]/10 text-[#0B3A6E] group-hover:bg-[#0B3A6E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">
                    {locale === 'ar' ? 'الهاتف المباشر' : 'Direct Phone'}
                  </div>
                  <div className="text-lg font-extrabold text-[#05162B] mt-0.5" dir="ltr">
                    {companyInfo.phone}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0B3A6E] shadow-sm transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#A6111B]/10 text-[#A6111B] group-hover:bg-[#A6111B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">
                    {locale === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Email'}
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-[#05162B] mt-0.5 break-all" dir="ltr">
                    {companyInfo.email}
                  </div>
                </div>
              </a>

              {/* WhatsApp Highlight */}
              <a
                href={companyInfo.whatsappUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/15 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-emerald-100">
                      {locale === 'ar' ? 'تواصل فوري وسريع' : 'Instant Messaging'}
                    </div>
                    <div className="text-base font-extrabold">
                      {locale === 'ar' ? 'محادثة مباشرة عبر واتساب' : 'Chat Directly on WhatsApp'}
                    </div>
                  </div>
                </div>
              </a>

              {/* Address & Regions */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0B3A6E] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      {locale === 'ar' ? 'المقر الرئيسي' : 'Headquarters Address'}
                    </div>
                    <div className="text-sm font-bold text-[#05162B] mt-0.5 leading-relaxed">
                      {t(companyInfo.headquarters)}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                  <Building2 className="w-5 h-5 text-[#A6111B] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      {locale === 'ar' ? 'نطاق التغطية الجغرافية' : 'Regional Presence'}
                    </div>
                    <div className="text-sm font-bold text-[#05162B] mt-0.5">
                      {t(companyInfo.regions)}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                  <Clock className="w-5 h-5 text-[#C8942E] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      {locale === 'ar' ? 'ساعات العمل' : 'Business Hours'}
                    </div>
                    <div className="text-sm font-semibold text-slate-700 mt-0.5">
                      {t(companyInfo.workingHours)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right/End: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-xl shadow-slate-900/5 space-y-6">
              <div className="space-y-1.5 border-b border-slate-100 pb-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3A6E]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{locale === 'ar' ? 'نموذج الاستفسارات وطلبات المشاريع' : 'Official Inquiry & Tender Form'}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#05162B]">
                  {locale === 'ar' ? 'أرسل تفاصيل مشروعك' : 'Send Your Project Details'}
                </h2>
                <p className="text-sm text-slate-500">
                  {locale === 'ar'
                    ? 'املأ البيانات أدناه وسيتواصل معكم مهندسونا المختصون في أقرب وقت ممكن.'
                    : 'Complete the form below and our engineering specialists will get back to you promptly.'}
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Location Map Section (Baljurashi, Al-Baha HQ) */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            badge={locale === 'ar' ? 'موقع المقر الرئيسي' : 'Headquarters Location'}
            title={locale === 'ar' ? 'بلجرشي — منطقة الباحة، المملكة العربية السعودية' : 'Baljurashi — Al-Baha Region, Saudi Arabia'}
            subtitle={t(companyInfo.headquarters)}
          />
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-[380px] bg-slate-100">
            <iframe
              title={locale === 'ar' ? 'خريطة موقع شركة الوسام للمقاولات - بلجرشي' : 'Al Wessam Contracting Co. Location Map - Baljurashi'}
              src="https://maps.google.com/maps?q=Baljurashi%20Al%20Baha%20Saudi%20Arabia&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
