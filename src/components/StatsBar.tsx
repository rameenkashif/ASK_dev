import React, { useState, useEffect, useRef } from 'react';
import { STAT_METRICS } from '../data/mockData';
import { Users, Building2, Globe, Award } from 'lucide-react';
import { motion, useInView } from 'motion/react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users className="w-7 h-7 text-[#F08B34]" />,
  Building2: <Building2 className="w-7 h-7 text-[#70C4E8]" />,
  Globe: <Globe className="w-7 h-7 text-[#F08B34]" />,
  Award: <Award className="w-7 h-7 text-[#70C4E8]" />,
};

interface CountUpNumberProps {
  rawString: string;
  isInView: boolean;
}

const CountUpNumber: React.FC<CountUpNumberProps> = ({ rawString, isInView }) => {
  const [count, setCount] = useState<number>(0);

  // Extract numerical value and suffix/prefix
  const cleanedNum = parseFloat(rawString.replace(/,/g, '')) || 0;
  const isPercentage = rawString.includes('%');
  const hasPlus = rawString.includes('+');

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    let start = 0;
    const end = cleanedNum;
    const duration = 1600; // 1.6s
    const startTime = performance.now();

    let animationFrameId: number;

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // EaseOutQuart easing for smooth dynamic deceleration
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.floor(easeOut * end);

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, cleanedNum]);

  const formattedNum = count.toLocaleString();

  return (
    <span>
      {formattedNum}
      {hasPlus && '+'}
      {isPercentage && '%'}
    </span>
  );
};

export const StatsBar: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  // once: false ensures that whenever the user scrolls away and comes back, the numbers load up again!
  const isInView = useInView(sectionRef, { amount: 0.2, once: false });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section ref={sectionRef} className="bg-[#0B1329] text-white py-12 relative overflow-hidden border-y border-slate-800">
      {/* Subtle Background Lighting */}
      <div className="absolute top-0 left-1/3 w-96 h-full bg-[#70C4E8]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-full bg-[#F08B34]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
          {STAT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`pt-6 md:pt-0 ${idx > 0 ? 'md:pl-8' : ''} flex flex-col justify-center transition-all duration-300 group cursor-default`}
            >
              <div className="flex items-center gap-3 mb-2">
                {/* ICON WITHOUT SQUARE BOX BACKGROUND */}
                <div className={`transition-transform duration-300 ${hoveredIdx === idx ? 'scale-110' : ''}`}>
                  {ICON_MAP[metric.icon]}
                </div>

                {/* Dynamic animated count-up number */}
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white group-hover:text-[#F08B34] transition-colors">
                  <CountUpNumber rawString={metric.value} isInView={isInView} />
                </div>
              </div>

              <div className="text-sm font-semibold text-slate-200 mt-1 group-hover:text-white transition-colors">
                {metric.label}
              </div>

              <div className="text-xs text-slate-400 mt-0.5 font-normal">
                {metric.subtext}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
