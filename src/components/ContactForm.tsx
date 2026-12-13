'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { companyInfo } from '@/data/company';

interface FormState {
  name: string;
  organization: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  website: string; // honeypot
}

const initialForm: FormState = {
  name: '',
  organization: '',
  email: '',
  phone: '',
  serviceType: 'general-contracting',
  message: '',
  website: '',
};

const serviceOptions = [
  { value: 'general-contracting', label: { ar: 'المقاولات العامة والمباني', en: 'General Contracting & Buildings' } },
  { value: 'heritage-development', label: { ar: 'تطوير وترميم المواقع التراثية', en: 'Heritage Site Development & Restoration' } },
  { value: 'parks-landscaping', label: { ar: 'الحدائق والمنتزهات والتكسية الحجرية', en: 'Parks, Landscaping & Stone Cladding' } },
  { value: 'infrastructure', label: { ar: 'البنية التحتية والسيول والقطع الصخري', en: 'Infrastructure, Drainage & Rock Works' } },
  { value: 'facility-maintenance', label: { ar: 'صيانة وتشغيل المرافق', en: 'Facility Operation & Maintenance' } },
  { value: 'government-tender', label: { ar: 'مناقصة أو تأهيل مشروع حكومي (اعتماد)', en: 'Government Tender / Pre-qualification' } },
  { value: 'other', label: { ar: 'استفسار عام آخر', en: 'Other General Inquiry' } },
];

export default function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    message: defaultSubject || '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side validation
    if (form.name.trim().length < 2) {
      setStatus('error');
      setErrorMsg(
        locale === 'ar'
          ? 'يرجى إدخال الاسم الكامل بشكل صحيح.'
          : 'Please enter your full name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setErrorMsg(
        locale === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (form.phone.trim().length < 8) {
      setStatus('error');
      setErrorMsg(
        locale === 'ar'
          ? 'يرجى إدخال رقم جوال صحيح للتواصل.'
          : 'Please enter a valid phone number.'
      );
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus('error');
      setErrorMsg(
        locale === 'ar'
          ? 'يرجى كتابة تفاصيل المشروع أو الاستفسار (10 أحرف على الأقل).'
          : 'Please describe your project or inquiry (at least 10 characters).'
      );
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(
          data.error ||
            (locale === 'ar'
              ? 'تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.'
              : 'Could not submit inquiry. Please try again.')
        );
        return;
      }

      setReferenceId(data.referenceId || '');
      setEmailSent(Boolean(data.emailForwarded));
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
      setErrorMsg(
        locale === 'ar'
          ? 'حدث خطأ في الاتصال بالخادم. يمكنك التواصل معنا مباشرة عبر واتساب أو الهاتف.'
          : 'Network error while submitting your inquiry. You may contact us directly via WhatsApp or phone.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-extrabold text-emerald-950">
          {locale === 'ar' ? 'تم استلام طلبكم بنجاح' : 'Your Inquiry Has Been Received'}
        </h3>
        <p className="text-sm text-emerald-900/80 max-w-md mx-auto leading-relaxed">
          {locale === 'ar'
            ? 'شكراً لتواصلكم مع شركة الوسام للمقاولات. تم تسجيل طلبكم وسيقوم فريقنا الهندسي والإداري بمراجعته والرد عليكم في أقرب وقت.'
            : 'Thank you for contacting Al Wessam Contracting Company. Your inquiry has been logged and our team will respond promptly.'}
        </p>
        {referenceId && (
          <div className="inline-block bg-white px-4 py-2 rounded-xl border border-emerald-200 text-sm">
            <span className="text-slate-500 me-2">
              {locale === 'ar' ? 'الرقم المرجعي:' : 'Reference ID:'}
            </span>
            <span className="font-mono font-bold text-[#0B3A6E]" dir="ltr">
              {referenceId}
            </span>
          </div>
        )}
        {emailSent && (
          <p className="text-xs text-emerald-700">
            {locale === 'ar'
              ? 'تم إرسال نسخة فورية إلى البريد الرسمي للشركة.'
              : 'An instant notification has been forwarded to our official email.'}
          </p>
        )}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="px-5 py-2.5 rounded-xl bg-[#0B3A6E] text-white text-sm font-bold hover:bg-[#082344] transition-colors cursor-pointer"
          >
            {locale === 'ar' ? 'إرسال استفسار جديد' : 'Send Another Inquiry'}
          </button>
          <a
            href={companyInfo.whatsappUrl(
              locale,
              locale === 'ar'
                ? `السلام عليكم، أرسلت استفساراً عبر الموقع برقم مرجعي ${referenceId}.`
                : `Hello, I submitted an inquiry on your website with Reference ID ${referenceId}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{locale === 'ar' ? 'متابعة عبر واتساب' : 'Follow Up on WhatsApp'}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-slate-800 mb-1.5">
            {locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder={locale === 'ar' ? 'مثال: م. خالد الغامدي' : 'e.g. Eng. Khalid Al-Ghamdi'}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all"
          />
        </div>

        <div>
          <label htmlFor="organization" className="block text-sm font-bold text-slate-800 mb-1.5">
            {locale === 'ar' ? 'الجهة / الشركة (اختياري)' : 'Organization / Company (Optional)'}
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            value={form.organization}
            onChange={handleChange}
            placeholder={locale === 'ar' ? 'اسم الجهة الحكومية أو الشركة' : 'Government entity or company name'}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-slate-800 mb-1.5">
            {locale === 'ar' ? 'رقم الجوال *' : 'Phone Number *'}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            dir="ltr"
            value={form.phone}
            onChange={handleChange}
            placeholder="+966 5X XXX XXXX"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-800 mb-1.5">
            {locale === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            dir="ltr"
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="serviceType" className="block text-sm font-bold text-slate-800 mb-1.5">
          {locale === 'ar' ? 'نوع المشروع أو الخدمة' : 'Project / Service Category'}
        </label>
        <select
          id="serviceType"
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all"
        >
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t(opt.label)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-bold text-slate-800 mb-1.5">
          {locale === 'ar' ? 'تفاصيل المشروع أو الاستفسار *' : 'Project Details or Inquiry *'}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          placeholder={
            locale === 'ar'
              ? 'اكتب نبذة عن موقع المشروع، نطاق الأعمال المطلوب، والجدول الزمني المتوقع...'
              : 'Describe your project location, required scope of work, and target timeline...'
          }
          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3A6E]/30 focus:border-[#0B3A6E] transition-all resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B3A6E] hover:bg-[#082344] disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-[#0B3A6E]/20 transition-all cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{locale === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{locale === 'ar' ? 'إرسال الطلب الرسمي' : 'Submit Official Inquiry'}</span>
            </>
          )}
        </button>

        <a
          href={companyInfo.whatsappUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold text-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{locale === 'ar' ? 'أو تواصل عبر واتساب' : 'Or Chat on WhatsApp'}</span>
        </a>
      </div>
    </form>
  );
}
