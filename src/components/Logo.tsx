import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showSubText = true }) => {
  const scale = size === 'sm' ? 0.75 : size === 'lg' ? 1.25 : 1.0;

  return (
    <div className={`inline-flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      {/* Three Slanted Logo Stripes matching attached logo image */}
      <div 
        className="flex items-center gap-1.5 transition-transform duration-300 group-hover:scale-105"
        style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}
      >
        <svg width="44" height="34" viewBox="0 0 54 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Slash 1: Sky Blue */}
          <path d="M14 2L2 42H9.5L21.5 2H14Z" fill="#70C4E8" />
          {/* Slash 2: Brand Orange */}
          <path d="M28 2L16 42H23.5L35.5 2H28Z" fill="#F08B34" />
          {/* Slash 3: Sky Blue */}
          <path d="M42 2L30 42H37.5L49.5 2H42Z" fill="#70C4E8" />
        </svg>

        {/* Brand Text Stack */}
        <div className="flex flex-col leading-none justify-center">
          <div className="flex items-baseline">
            <span className="font-extrabold tracking-tight text-[#F08B34] text-2xl font-sans uppercase">
              ASK
            </span>
            <span className="ml-1.5 text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#F08B34]/10 text-[#F08B34]">
              LMS
            </span>
          </div>
          {showSubText && (
            <span className="text-xs font-semibold tracking-wide text-[#70C4E8] capitalize -mt-0.5">
              Development
            </span>
          )}
        </div>
      </div>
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
