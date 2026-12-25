import React from 'react';
import { cn } from '@/lib/utils';
import { BaseProps } from '@/types';

interface SectionHeadingProps extends BaseProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  titleAs?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  titleAs: TitleTag = 'h2',
  className,
}: SectionHeadingProps) {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  }[align];

  return (
    <div className={cn('flex flex-col max-w-3xl mb-10 sm:mb-16', alignClasses, className)}>
      {eyebrow && (
        <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#4F46E5] uppercase mb-3">
          {eyebrow}
        </span>
      )}
      <TitleTag className="font-editorial text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight text-[#15283F] leading-[1.12]">
        {title}
      </TitleTag>
      {description && (
        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
          {description}
        </p>
      )}
    </div>
  );
}
