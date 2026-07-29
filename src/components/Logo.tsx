import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubText?: boolean;
  variant?: 'default' | 'beige';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md', 
  showSubText = true,
  variant = 'default' 
}) => {
  const scale = size === 'sm' ? 0.75 : size === 'lg' ? 1.25 : 1.0;
  const isBeige = variant === 'beige';

  const slashColor1 = isBeige ? '#FAF8F3' : '#70C4E8';
  const slashColor2 = isBeige ? '#FFF3E0' : '#F08B34';
  const slashColor3 = isBeige ? '#FAF8F3' : '#70C4E8';

  const askTextColor = isBeige ? '#FAF8F3' : '#F08B34';
  const subtextColor = isBeige ? '#FFF3E0' : '#70C4E8';

  return (
    <div className={`inline-flex items-center gap-2 select-none group cursor-pointer ${className}`}>
      {/* Three Slanted Logo Stripes matching attached logo image */}
      <div 
        className="flex items-center gap-1.5 transition-transform duration-300 group-hover:scale-105"
        style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}
      >
        <svg width="44" height="34" viewBox="0 0 54 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Slash 1 */}
          <path d="M14 2L2 42H9.5L21.5 2H14Z" fill={slashColor1} />
          {/* Slash 2 */}
          <path d="M28 2L16 42H23.5L35.5 2H28Z" fill={slashColor2} />
          {/* Slash 3 */}
          <path d="M42 2L30 42H37.5L49.5 2H42Z" fill={slashColor3} />
        </svg>

        {/* Brand Text Stack */}
        <div className="flex flex-col leading-none justify-center">
          <div className="flex items-baseline">
            <span className={`font-extrabold tracking-tight text-2xl font-sans uppercase`} style={{ color: askTextColor }}>
              ASK
            </span>
          </div>
          {showSubText && (
            <span className={`text-xs font-semibold tracking-wide capitalize mt-0.5`} style={{ color: subtextColor }}>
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
