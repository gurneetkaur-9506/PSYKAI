import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  elevated?: boolean;
  children: React.ReactNode;
}

export function Card({
  interactive = false,
  elevated = false,
  className = '',
  children,
  ...props
}: CardProps) {
  const base = elevated
    ? 'bg-[#1D2330] border border-white/[0.08] rounded-2xl'
    : 'bg-[#151922] border border-[#232938] rounded-2xl';

  const interactiveClasses = interactive
    ? 'transition-all duration-150 hover:bg-[#1D2330] hover:border-[#00D4FF]/30 cursor-pointer'
    : '';

  return (
    <div className={`${base} ${interactiveClasses} ${className}`} {...props}>
      {children}
    </div>
  );
}
