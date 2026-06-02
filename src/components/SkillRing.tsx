import React, { useEffect, useState } from 'react';

interface SkillRingProps {
  percent: number;
  label: string;
  colorClass?: string; // e.g. 'stroke-primary' or 'stroke-secondary'
}

export const SkillRing: React.FC<SkillRingProps> = ({
  percent,
  label,
  colorClass = 'stroke-primary'
}) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius; // 251.2
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    // Staggered animation
    const timer = setTimeout(() => {
      const progressOffset = circumference - (percent / 100) * circumference;
      setOffset(progressOffset);
    }, 150);
    return () => clearTimeout(timer);
  }, [percent, circumference]);

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative w-20 h-20 mb-2">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Track circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            className="stroke-white/10"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            className={`transition-all duration-1000 ease-out ${colorClass}`}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-label-mono text-xs text-on-surface">
          {percent}%
        </div>
      </div>
      <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider text-center">{label}</span>
    </div>
  );
};
