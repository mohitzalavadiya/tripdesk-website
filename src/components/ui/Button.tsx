import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'teal' | 'navy' | 'secondary' | 'outline' | 'ghost' | 'outlineDark';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isExternal?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  isExternal,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variantClasses = {
    primary:
      'bg-[#4F46E5] text-white hover:bg-[#4338CA] shadow-sm shadow-[#4F46E5]/20 hover:shadow-md hover:shadow-[#4F46E5]/25 hover:-translate-y-0.5 focus-visible:outline-[#4F46E5]',
    teal:
      'bg-[#4F46E5] text-white hover:bg-[#4338CA] shadow-sm shadow-[#4F46E5]/20 hover:shadow-md hover:shadow-[#4F46E5]/25 hover:-translate-y-0.5 focus-visible:outline-[#4F46E5]',
    navy:
      'bg-[#15283F] text-white hover:bg-[#1E3756] shadow-sm hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-[#15283F]',
    secondary:
      'bg-[#F4F7FA] text-[#15283F] hover:bg-[#E7EEF5] focus-visible:outline-[#4F46E5]',
    outline:
      'border border-[#DCE4EE] bg-white text-[#15283F] hover:bg-[#F4F7FA] hover:border-[#B9C7D8] focus-visible:outline-[#4F46E5] shadow-2xs hover:shadow-xs',
    outlineDark:
      'border border-white/25 bg-white/10 text-white hover:bg-white/15 hover:border-white/40 focus-visible:outline-white shadow-xs',
    ghost:
      'text-slate-600 hover:text-[#15283F] hover:bg-[#F4F7FA] focus-visible:outline-[#4F46E5]',
  }[variant];

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 font-semibold',
    md: 'text-sm px-4.5 py-2.5 gap-2 font-semibold',
    lg: 'text-base px-6 py-3.5 gap-2.5 font-bold',
  }[size];

  const combinedClasses = cn(baseClasses, variantClasses, sizeClasses, className);

  if (href) {
    if (isExternal || href.startsWith('http')) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
