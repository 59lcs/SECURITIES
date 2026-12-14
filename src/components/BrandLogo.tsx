import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#071B33]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Protective Shield */}
        <path
          d="M20 3L6 8.5V19.5C6 28.4 11.95 36.45 20 39C28.05 36.45 34 28.4 34 19.5V8.5L20 3Z"
          fill={variant === 'light' ? '#0D2747' : '#071B33'}
          stroke="#D6A84F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner Shield Accent */}
        <path
          d="M20 7.5L10 11.5V19.5C10 26.2 14.3 32.3 20 34.4C25.7 32.3 30 26.2 30 19.5V11.5L20 7.5Z"
          stroke="#D6A84F"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        {/* Logistics Forward Chevron + Protective Core */}
        <path
          d="M14.5 22.5L20 14.5L25.5 22.5"
          stroke="#D6A84F"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 26.5L20 21.5L23.5 26.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-sm sm:text-base font-bold tracking-[0.06em] ${textColor} whitespace-nowrap shrink-0`}
      >
        RAMDEHL GOBAL SECURUTIES
      </span>
    </span>
  );
};
