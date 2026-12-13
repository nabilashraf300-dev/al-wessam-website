'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Building2, ArrowLeft, ArrowRight, Clock, CheckCircle2, HardHat } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { ProjectItem } from '@/data/projects';
import ProgressRing from './ProgressRing';

interface ProjectCardProps {
  project: ProjectItem;
  variant?: 'ongoing' | 'executed';
}

export default function ProjectCard({ project, variant }: ProjectCardProps) {
  const { locale, t } = useLanguage();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const isOngoing = (variant || (project.status === 'in-progress' ? 'ongoing' : 'executed')) === 'ongoing';

  if (isOngoing) {
    return (
      <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#061A33] via-[#0B3A6E] to-[#082344] text-white border border-white/15 shadow-xl shadow-slate-900/15 flex flex-col justify-between">
        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />
        {/* Top brand accent stripe */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#A6111B] via-[#DFAF4E] to-[#1B75BC]" />

        <div className="relative p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2.5 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[#DFAF4E] text-xs font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DFAF4E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DFAF4E]" />
                </span>
                <span>{locale === 'ar' ? 'مشروع قيد التنفيذ' : 'Project In Progress'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug group-hover:text-[#DFAF4E] transition-colors">
                {t(project.title)}
              </h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#DFAF4E] shrink-0" />
                  {t(project.location)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardHat className="w-4 h-4 text-sky-300 shrink-0" />
                  {t(project.client)}
                </span>
              </div>
            </div>

            <ProgressRing
              percentage={project.completion}
              size={88}
              strokeWidth={7}
              accent={project.completion >= 90 ? 'gold' : 'navy'}
              label={locale === 'ar' ? 'الإنجاز' : 'Done'}
            />
          </div>

          {/* Description */}
          <p className="text-sm text-slate-200/90 leading-relaxed">
            {t(project.summary)}
          </p>

          {/* Linear Progress Bar */}
          <div className="space-y-2 bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#DFAF4E]" />
                {locale === 'ar' ? 'نسبة الإنجاز الحالية' : 'Current Completion Rate'}
              </span>
              <span className="text-[#DFAF4E] text-sm" dir="ltr">
                {project.completion}%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A6111B] via-[#DFAF4E] to-emerald-400 transition-all duration-1000"
                style={{ width: `${project.completion}%` }}
              />
            </div>
            {project.milestones && (
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                {project.milestones.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        m.done ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
                      }`}
                    />
                    <span className="truncate">{t(m.label)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="text-xs text-slate-400">
              {locale === 'ar' ? 'الحالة: جاري التنفيذ الميداني' : 'Status: Active Site Execution'}
            </span>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#DFAF4E] hover:text-white transition-colors"
            >
              <span>{locale === 'ar' ? 'تفاصيل المشروع' : 'Project Details'}</span>
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Executed Project Card with Real Site Photography
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#0B3A6E]/30 transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {project.images[0] ? (
          <img
            src={project.images[0]}
            alt={t(project.title)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-[#0B3A6E] flex items-center justify-center text-white/40">
            <Building2 className="w-12 h-12" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05162B]/80 via-[#05162B]/15 to-transparent" />
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[#05162B]/85 backdrop-blur-sm text-white text-xs font-bold border border-white/15">
            {t(project.categoryLabel)}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/95 text-white text-xs font-bold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {locale === 'ar' ? 'منفّذ' : 'Delivered'}
          </span>
        </div>
        <div className="absolute bottom-3 inset-x-3 flex items-center gap-1.5 text-white/95 text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#DFAF4E] shrink-0" />
          <span className="truncate">{t(project.location)}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#A6111B]">
            {t(project.client)}
          </div>
          <h3 className="text-lg font-bold text-[#05162B] group-hover:text-[#0B3A6E] transition-colors leading-snug line-clamp-2">
            {t(project.title)}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {t(project.summary)}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-[#0B3A6E]">
          <span>{locale === 'ar' ? 'استعراض التفاصيل والصور' : 'View Photos & Scope'}</span>
          <ArrowIcon className="w-4 h-4 text-[#A6111B] transition-transform group-hover:scale-110" />
        </div>
      </div>
    </Link>
  );
}
