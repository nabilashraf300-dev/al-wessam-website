'use client';

import React, { useEffect } from 'react';
import { X, ShieldCheck, Calendar, Hash, Building } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { CertificateItem } from '@/data/certifications';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#05162B]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t(certificate.title)}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#05162B] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DFAF4E]">
              <ShieldCheck className="w-4 h-4" />
              {t(certificate.categoryLabel)}
            </span>
            <h3 className="text-lg sm:text-xl font-bold truncate mt-0.5">
              {t(certificate.title)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'ar' ? 'إغلاق' : 'Close'}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Metadata strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-start gap-2">
              <Building className="w-4 h-4 text-[#0B3A6E] shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500 text-xs">{locale === 'ar' ? 'الجهة المصدرة' : 'Issuing Authority'}</div>
                <div className="font-bold text-slate-900">{t(certificate.authority)}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Hash className="w-4 h-4 text-[#A6111B] shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500 text-xs">{locale === 'ar' ? 'رقم الوثيقة' : 'Document Number'}</div>
                <div className="font-bold text-slate-900" dir="ltr">{certificate.number}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-500 text-xs">{locale === 'ar' ? 'الصلاحية' : 'Validity'}</div>
                <div className="font-bold text-emerald-700">{t(certificate.validUntil)}</div>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {t(certificate.details)}
          </p>

          {/* Official Scanned Certificate Image */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center p-2">
            <img
              src={certificate.image}
              alt={t(certificate.title)}
              className="max-h-[60vh] w-auto object-contain rounded-lg shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
