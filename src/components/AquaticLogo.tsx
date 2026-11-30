import React from 'react';

interface AquaticLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const AquaticLogo: React.FC<AquaticLogoProps> = ({
  className = '',
  showWordmark = true,
}) => {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-[#E2C07D]"
      >
        <path
          d="M16 3C10.477 3 6 7.477 6 13C6 15.2 7.5 16.2 9.5 16.2H22.5C24.5 16.2 26 15.2 26 13C26 7.477 21.523 3 16 3Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M10.5 16.2C10.5 21 9 25 7.5 28"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <path
          d="M14.2 16.2C14.2 21.8 13.4 26 12.6 29"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M17.8 16.2C17.8 21.8 18.6 26 19.4 29"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M21.5 16.2C21.5 21 23 25 24.5 28"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <circle cx="16" cy="10.5" r="2" fill="#2DD4BF" fillOpacity="0.85" />
      </svg>
      {showWordmark && (
        <span className="font-display text-xl font-bold tracking-[0.2em] uppercase text-[#F1EFEA]">
          AQUATILIS
        </span>
      )}
    </span>
  );
};
