'use client';

import React from 'react';

interface ArkaviaLogoProps {
  className?: string;
  monoWhite?: boolean;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ArkaviaLogo({
  className = '',
  monoWhite = false,
  showWordmark = true,
  size = 'md',
}: ArkaviaLogoProps) {
  const iconSize = size === 'sm' ? 22 : size === 'lg' ? 32 : 26;
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left pillar — Web engineering */}
        <rect
          x="13.8"
          y="4"
          width="6.4"
          height="28.5"
          rx="3.2"
          transform="rotate(20 13.8 4)"
          fill="currentColor"
        />
        {/* Right pillar — SMM creative */}
        <rect
          x="16.4"
          y="6.2"
          width="6.4"
          height="27.2"
          rx="3.2"
          transform="rotate(-20 16.4 6.2)"
          fill={monoWhite ? '#FFFFFF' : 'var(--primary)'}
        />
        {/* Centered geometric dot */}
        <circle cx="18" cy="24.5" r="3" fill="currentColor" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold lowercase tracking-[-0.04em] leading-none ${textSize}`}
        >
          arkavia
        </span>
      )}
    </span>
  );
}

export function SparkleIcon({
  className = '',
  size = 28,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 1C21.2 12.6 27.4 18.8 39 20C27.4 21.2 21.2 27.4 20 39C18.8 27.4 12.6 21.2 1 20C12.6 18.8 18.8 12.6 20 1Z"
        fill="var(--primary)"
      />
    </svg>
  );
}
