import React from 'react';

interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'orange' | 'green' | 'slate';
  size?: 'sm' | 'md';
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  pulse = false,
  className = '',
}) => {
  const styles = {
    cyan: 'text-[#00F0FF] border-[#00F0FF]/40 bg-[#00F0FF]/10',
    orange: 'text-[#FF6B00] border-[#FF6B00]/40 bg-[#FF6B00]/10',
    green: 'text-[#00FF66] border-[#00FF66]/40 bg-[#00FF66]/10',
    slate: 'text-slate-400 border-slate-700 bg-slate-800/40',
  }[variant];

  const sizeStyles = {
    sm: 'text-[10px] tracking-wider px-2 py-0.5',
    md: 'text-xs tracking-widest px-2.5 py-1',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono uppercase border select-none font-semibold ${styles} ${sizeStyles} ${className}`}
      style={{ clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' }}
    >
      {pulse && (
        <span
          className={`w-1.5 h-1.5 rounded-full animate-ping ${
            variant === 'cyan'
              ? 'bg-[#00F0FF]'
              : variant === 'orange'
              ? 'bg-[#FF6B00]'
              : variant === 'green'
              ? 'bg-[#00FF66]'
              : 'bg-slate-400'
          }`}
        />
      )}
      {children}
    </span>
  );
};

