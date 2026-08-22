import React from 'react';

export const StylishLogo = ({ size = 'md', showText = true, className = '' }) => {
  const sizeMap = {
    sm: { width: 32, height: 26, fontSize: 'text-xl' },
    md: { width: 44, height: 36, fontSize: 'text-2xl' },
    lg: { width: 60, height: 50, fontSize: 'text-3xl' },
    xl: { width: 90, height: 75, fontSize: 'text-5xl' },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center space-x-2.5 select-none ${className}`}>
      <svg
        width={currentSize.width}
        height={currentSize.height}
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M 52,18 A 22,22 0 1,1 28,45"
          fill="none"
          stroke="#4392F9"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 48,62 A 22,22 0 1,1 72,35"
          fill="none"
          stroke="#F83758"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span
          className={`font-serif italic font-extrabold tracking-tight text-[#4392F9] ${currentSize.fontSize}`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Stylish
        </span>
      )}
    </div>
  );
};

export default StylishLogo;
