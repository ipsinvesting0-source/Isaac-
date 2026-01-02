import React from 'react';

interface AdBannerProps {
  position: 'top' | 'sidebar' | 'footer' | 'inline';
}

export const AdBanner: React.FC<AdBannerProps> = ({ position }) => {
  // In a real scenario, this would inject ad scripts
  return (
    <div className={`
      w-full bg-neutral-900 flex items-center justify-center border border-neutral-800 text-neutral-600 text-xs font-mono uppercase tracking-widest
      ${position === 'top' ? 'h-24 mb-6' : ''}
      ${position === 'sidebar' ? 'h-64 w-full mb-6' : ''}
      ${position === 'footer' ? 'h-32 mt-8' : ''}
      ${position === 'inline' ? 'h-20 my-4' : ''}
    `}>
      <span className="opacity-50">Publicidade ({position})</span>
    </div>
  );
};