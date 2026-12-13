'use client';

import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'start',
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={`space-y-3 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide ${
            light
              ? 'bg-white/10 text-[#DFAF4E] border border-white/15'
              : 'bg-[#0B3A6E]/8 text-[#0B3A6E] border border-[#0B3A6E]/15'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#A6111B]" />
          <span>{badge}</span>
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight ${
          light ? 'text-white' : 'text-[#05162B]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            light ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`flex items-center gap-1.5 pt-1 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-1 w-12 rounded-full bg-[#0B3A6E]" />
        <span className="h-1 w-5 rounded-full bg-[#A6111B]" />
        <span className="h-1 w-2.5 rounded-full bg-[#C8942E]" />
      </div>
    </div>
  );
}
