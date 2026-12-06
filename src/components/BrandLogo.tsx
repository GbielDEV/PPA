import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const markBg = isLight ? 'rgba(241, 250, 238, 0.08)' : '#1D3557';
  const markBorder = isLight ? 'rgba(168, 218, 220, 0.25)' : '#1D3557';
  const textMain = isLight ? 'text-[#F1FAEE]' : 'text-[#1D3557]';
  const textSub = isLight ? 'text-[#A8DADC]/70' : 'text-[#1D3557]/60';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
        style={{
          backgroundColor: markBg,
          border: `1px solid ${markBorder}`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8">
          <path
            d="M14 32C14 22.0589 22.0589 14 32 14C41.9411 14 50 22.0589 50 32"
            stroke="#A8DADC"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M32 20C27.2 24.4 26.6 30.6 32 35.6C37.4 30.6 36.8 24.4 32 20Z"
            fill="#2A9D8F"
          />
          <path
            d="M13 42C19.5 37.8 25.8 37.8 32 42C38.2 46.2 44.5 46.2 51 42"
            stroke="#F1FAEE"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M19 49.5C23.8 46.7 28 46.7 32 49.5C36 52.3 40.2 52.3 45 49.5"
            stroke="#6CC0B3"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-lg font-semibold tracking-[0.06em] uppercase ${textMain}`}>
            Respira <span className="text-[#4DC4B5]">Valença</span>
          </span>
          <span className={`mt-0.5 text-[10px] font-medium tracking-[0.16em] uppercase ${textSub}`}>
            IFBA • Turma 83631
          </span>
        </span>
      )}
    </span>
  );
};
