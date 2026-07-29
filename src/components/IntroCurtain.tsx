import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface IntroCurtainProps {
  onStartReveal: () => void;
  onComplete: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onStartReveal, onComplete }) => {
  const [showLogo, setShowLogo] = useState(true);
  const [startColumns, setStartColumns] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Stage 1: Display logo for 1.1s
    const logoTimer = setTimeout(() => {
      setShowLogo(false);
    }, 1100);

    // Stage 2: Start curtain columns moving up sequentially at 1.3s
    const columnsTimer = setTimeout(() => {
      setStartColumns(true);
    }, 1300);

    // Stage 3: As the last block is ascending up (around 2.3s), trigger page element reveals
    const revealTimer = setTimeout(() => {
      onStartReveal();
    }, 2300);

    // Stage 4: Unmount curtain completely at 3.3s
    const completeTimer = setTimeout(() => {
      setIsFinished(true);
      onComplete();
    }, 3300);

    return () => {
      clearTimeout(logoTimer);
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
        />
      ))}

      {/* Same Logo as webpage centered over the orange curtain */}
      <AnimatePresence>
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -25, scale: 0.95 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-amber-900/10 shadow-2xl">
              <Logo variant="lightblue" size="lg" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
