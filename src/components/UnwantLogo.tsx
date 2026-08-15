'use client';

import React from 'react';

interface UnwantLogoProps {
  variant?: 'full' | 'badge-only' | 'inline' | 'white';
  className?: string;
  size?: number;
}

/**
 * The official UNwant logo badge matching the brand printables:
 * Deep vibrant purple background (#7033F3), rounded corners,
 * bold white 'UN' on top line, and 'want' directly underneath.
 */
export const UnwantLogoBadge: React.FC<{ size?: number; className?: string }> = ({ size = 44, className = '' }) => {
  return (
    <div
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`bg-[#7033F3] text-white rounded-[22%] shadow-md flex flex-col items-center justify-center leading-none select-none shrink-0 ${className}`}
    >
      <span className="font-black text-white uppercase tracking-tight" style={{ fontSize: `${size * 0.42}px`, lineHeight: 0.9 }}>
        UN
      </span>
      <span className="font-extrabold text-white lowercase tracking-tight -mt-[0.08em]" style={{ fontSize: `${size * 0.28}px`, lineHeight: 0.9 }}>
        want
      </span>
    </div>
  );
};

export const UnwantLogo: React.FC<UnwantLogoProps> = ({ variant = 'full', className = '', size = 44 }) => {
  if (variant === 'badge-only') {
    return <UnwantLogoBadge size={size} className={className} />;
  }

  if (variant === 'white') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <UnwantLogoBadge size={size} />
        <div className="flex flex-col">
          <span className="text-2xl font-black tracking-tight text-white font-sans lowercase">
            unwant
          </span>
          <span className="text-[10px] text-violet-200 font-medium tracking-wide">
            Smart Laundry. Simplified.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Brand Icon Badge matching exact printables */}
      <UnwantLogoBadge size={size} />

      {variant === 'full' && (
        <div className="flex flex-col">
          <div className="flex items-center">
            <span className="text-2xl font-black tracking-tight text-violet-700 font-sans lowercase">
              unwant
            </span>
            <span className="ml-1.5 inline-block w-2 h-2 rounded-full bg-violet-500 animate-pulse"></span>
          </div>
          <span className="text-[11px] text-slate-500 font-semibold tracking-tight -mt-0.5">
            Smart Laundry. Simplified.
          </span>
        </div>
      )}
    </div>
  );
};

