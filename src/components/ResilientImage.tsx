import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  pattern?: 'grid' | 'layers' | 'columns';
}

function PatternGraphic({ pattern }: { pattern: 'grid' | 'layers' | 'columns' }) {
  if (pattern === 'layers') {
    return (
      <svg
        viewBox="0 0 240 160"
        fill="none"
        aria-hidden="true"
        className="h-28 w-44 text-slate-300"
      >
        <rect x="24" y="24" width="144" height="84" rx="4" stroke="currentColor" strokeWidth="1.25" fill="#FFFFFF" />
        <rect x="48" y="42" width="144" height="84" rx="4" stroke="currentColor" strokeWidth="1.25" fill="#FAFAFA" />
        <rect x="72" y="60" width="144" height="76" rx="4" stroke="#1E40AF" strokeOpacity="0.45" strokeWidth="1.25" fill="#FFFFFF" />
        <line x1="92" y1="84" x2="178" y2="84" stroke="currentColor" strokeWidth="1.5" />
        <line x1="92" y1="100" x2="154" y2="100" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    );
  }

  if (pattern === 'columns') {
    return (
      <svg
        viewBox="0 0 240 160"
        fill="none"
        aria-hidden="true"
        className="h-28 w-44 text-slate-300"
      >
        <rect x="20" y="24" width="60" height="112" rx="4" stroke="currentColor" strokeWidth="1.25" fill="#FFFFFF" />
        <rect x="92" y="24" width="128" height="50" rx="4" stroke="#1E40AF" strokeOpacity="0.45" strokeWidth="1.25" fill="#FFFFFF" />
        <rect x="92" y="86" width="58" height="50" rx="4" stroke="currentColor" strokeWidth="1.25" fill="#FFFFFF" />
        <rect x="162" y="86" width="58" height="50" rx="4" stroke="currentColor" strokeWidth="1.25" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      aria-hidden="true"
      className="h-28 w-44 text-slate-300"
    >
      <path d="M24 44H216M24 80H216M24 116H216" stroke="currentColor" strokeWidth="1" />
      <path d="M64 20V140M120 20V140M176 20V140" stroke="currentColor" strokeWidth="1" />
      <rect x="64" y="44" width="56" height="36" fill="#1E40AF" fillOpacity="0.1" stroke="#1E40AF" strokeOpacity="0.55" strokeWidth="1.25" />
      <rect x="120" y="80" width="56" height="36" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  pattern = 'grid',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F4F5] px-6 py-8 text-center ${className}`}
      >
        <PatternGraphic pattern={pattern} />
        <span className="mt-3 text-xs font-medium tracking-tight text-slate-500">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
