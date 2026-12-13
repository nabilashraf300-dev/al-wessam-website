'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  accent?: 'navy' | 'gold' | 'crimson';
  label?: string;
}

export default function ProgressRing({
  percentage,
  size = 92,
  strokeWidth = 8,
  accent = 'gold',
  label,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const strokeColor =
    accent === 'crimson'
      ? '#C4161C'
      : accent === 'navy'
      ? '#1B75BC'
      : '#DFAF4E';

  return (
    <div className="relative inline-flex flex-col items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-extrabold text-white leading-none" dir="ltr">
          {percentage}%
        </span>
        {label && (
          <span className="text-[10px] font-semibold text-slate-300 mt-0.5">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
