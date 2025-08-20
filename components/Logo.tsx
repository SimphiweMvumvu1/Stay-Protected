import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'blue' | 'white';
}

export function Logo({ size = 'md', showText = false, variant = 'blue' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  const iconColor = variant === 'white' ? '#ffffff' : '#003ce0';
  const textColor = variant === 'white' ? 'text-white' : 'text-[#003ce0]';

  return (
    <div className="flex items-center gap-3">
      <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wings */}
          <path
            d="M20 45C15 40 10 35 15 30C20 25 30 35 35 40L45 45"
            fill={iconColor}
            fillOpacity="0.7"
          />
          <path
            d="M80 45C85 40 90 35 85 30C80 25 70 35 65 40L55 45"
            fill={iconColor}
            fillOpacity="0.7"
          />
          
          {/* Shield */}
          <path
            d="M50 15L35 25V50C35 65 50 85 50 85C50 85 65 65 65 50V25L50 15Z"
            fill={iconColor}
          />
          
          {/* Shield accent */}
          <path
            d="M50 20L40 28V50C40 62 50 78 50 78C50 78 60 62 60 50V28L50 20Z"
            fill="white"
            fillOpacity="0.2"
          />
          
          {/* Checkmark in shield */}
          <path
            d="M45 45L48 48L58 38"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {showText && (
        <div className={`${textColor} font-bold tracking-tight ${textSizes[size]}`}>
          StaySafe
        </div>
      )}
    </div>
  );
}