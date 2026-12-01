import React, {useState} from 'react';
import {Activity} from 'lucide-react';
import {ImageTreatment} from '../types/tweaks';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  treatment?: ImageTreatment;
  aspectClass?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  treatment = 'natural',
  aspectClass = '',
}) => {
  const [failed, setFailed] = useState(false);

  const filterClass =
    treatment === 'monochrome'
      ? 'grayscale contrast-110'
      : treatment === 'desaturated'
        ? 'saturate-50 contrast-105'
        : '';

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        style={{
          backgroundColor: 'var(--twk-surface-alt)',
          color: 'var(--twk-text-muted)',
          border: '1px solid var(--twk-border)',
        }}
        role="img"
        aria-label={alt}
      >
        <Activity className="w-7 h-7 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium max-w-[24ch]">{alt}</span>
      </div>
    );
  }

  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${aspectClass} ${filterClass} transition-all duration-200 ${className}`}
    />
  );
};
