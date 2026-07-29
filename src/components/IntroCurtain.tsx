import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

interface IntroCurtainProps {
  onStartReveal: () => void;
  onComplete: () => void;
}

// The logo rides along with this column so it moves with the curtain instead of fading independently.
const LOGO_COLUMN_INDEX = 1;

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onStartReveal, onComplete }) => {
  const [startColumns, setStartColumns] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Stage 1: Start curtain columns moving up sequentially at 1.3s
    const columnsTimer = setTimeout(() => {
      setStartColumns(true);
    }, 1300);

    // Stage 2: As the last block is ascending up (around 2.3s), trigger page element reveals
    const revealTimer = setTimeout(() => {
      onStartReveal();
    }, 2300);

    // Stage 3: Unmount curtain completely at 3.3s
    const completeTimer = setTimeout(() => {
      setIsFinished(true);
      onComplete();
    }, 3300);

    return () => {
      clearTimeout(columnsTimer);
      clearTimeout(revealTimer);
      clearTimeout(completeTimer);
    };
  }, [onStartReveal, onComplete]);

  if (isFinished) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex overflow-hidden">
      {/* 4 Vertical Rectangles covering the full viewport initially appearing as one single solid orange screen */}
      {[0, 1, 2, 3].map((index) => (
        <motion.div
          key={index}
          initial={{ y: '0%' }}
          animate={{ y: startColumns ? '-100%' : '0%' }}
          transition={{
            duration: 1.0,
            delay: index * 0.25, // Staggered left to right: 0.0s, 0.25s, 0.50s, 0.75s
            ease: [0.65, 0, 0.35, 1], // Custom smooth ease-in-out curve
          }}
          className="w-1/4 h-full bg-[#F08B34] relative shrink-0 border-none outline-none"
        >
          {index === LOGO_COLUMN_INDEX && (
            // position: fixed inside a transformed ancestor is contained by that ancestor, so the
            // logo tracks the column's translateY 1:1 while vw/vh keep it centered on the viewport.
            <div
              className="fixed flex items-center justify-center"
              style={{ left: '50vw', top: '50vh', transform: 'translate(-50%, -50%)' }}
            >
              <Logo variant="lightblue" size="lg" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
