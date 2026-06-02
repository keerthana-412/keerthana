import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card rounded-xl p-6 transition-all duration-300
        ${hoverEffect ? 'hover:bg-surface-container/60 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30 cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
