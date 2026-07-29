import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

interface CountUpNumberProps {
  value: string | number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({ 
  value, 
  duration = 1600, 
  className = '',
  prefix = '',
  suffix = ''
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  // once: false ensures that whenever user scrolls into view, the number animate loads up!
  const isInView = useInView(ref, { amount: 0.15, once: false });
  const [displayCount, setDisplayCount] = useState<number>(0);

  const rawStr = String(value);
  // Extract number including decimals
  const matchNum = rawStr.match(/[\d,.]+/);
  const cleanNumStr = matchNum ? matchNum[0].replace(/,/g, '') : '0';
  const numericVal = parseFloat(cleanNumStr) || 0;
  
  const isPercentage = rawStr.includes('%') || suffix.includes('%');
  const hasPlus = rawStr.includes('+') || suffix.includes('+');
  const hasDecimal = cleanNumStr.includes('.');

  useEffect(() => {
    if (!isInView) {
      setDisplayCount(0);
      return;
    }

    const end = numericVal;
    const startTime = performance.now();
    let frameId: number;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Dynamic EaseOutQuart curve
      const easeOut = 1 - Math.pow(1 - progress, 4);
      
      const current = easeOut * end;
      setDisplayCount(hasDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayCount(end);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, numericVal, duration, hasDecimal]);

  const formattedNum = hasDecimal 
    ? displayCount.toFixed(1) 
    : displayCount.toLocaleString();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formattedNum}
      {hasPlus && '+'}
      {isPercentage && '%'}
      {suffix}
    </span>
  );
};
