import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'color' | 'lightblue';
}

const LOGO_SRC: Record<NonNullable<LogoProps['variant']>, string> = {
  color: '/logos/ask-logo-color.png',
  lightblue: '/logos/ask-logo-lightblue.png',
};

const HEIGHT_PX: Record<NonNullable<LogoProps['size']>, number> = {
  sm: 38,
  md: 48,
  lg: 68,
  xl: 108,
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'color',
}) => {
  return (
    <div className={`inline-flex items-center select-none group cursor-pointer ${className}`}>
      <img
        src={LOGO_SRC[variant]}
        alt="ASK Development"
        className="transition-transform duration-300 group-hover:scale-105 w-auto"
        style={{ height: HEIGHT_PX[size] }}
      />
    </div>
  );
};

export const SkillGridLogoBadge: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-semibold">
      <span className="w-5 h-5 rounded-md bg-[#F08B34] text-white flex items-center justify-center font-bold text-xs shadow-sm">
        S
      </span>
      <span>SkillGrid by ASK Development</span>
    </div>
  );
};
