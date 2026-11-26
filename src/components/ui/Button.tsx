import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]';

  const sizeClasses = {
    sm: 'h-9 px-3.5 text-xs',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-5 text-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#00D4FF] text-[#0B0E14] font-semibold hover:bg-[#3CD7FF] hover:shadow-[0_0_16px_rgba(0,212,255,0.35)] active:scale-[0.99]',
    secondary:
      'bg-[#151922] text-[#F1F5F9] border border-[#232938] hover:border-[#00D4FF]/40 hover:bg-[#1D2330]',
    ghost:
      'bg-transparent text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/[0.04]',
    danger:
      'bg-[#93000A]/30 text-[#FFB4AB] border border-[#FFB4AB]/30 hover:bg-[#93000A]/50',
  }[variant];

  return (
    <button
      type={type}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
