import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const CARDS = [
  { src: '/hero-cards/hr-compliance-certification.png', alt: 'HR Laws, Compliance & Ethics Certification course card' },
  { src: '/hero-cards/training-calendar-2026.png', alt: "ASK's 2026 quarterly training calendar" },
  { src: '/hero-cards/webinar-calendar-2026.png', alt: "2026 Professional Webinar's Calendar" },
  { src: '/hero-cards/webinar-personal-reinvention.png', alt: 'The Art of Personal Reinvention webinar announcement' },
];

const HOLD_MS = 2800;
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const HeroCardStack: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CARDS.length);
    }, HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  const card = CARDS[index];

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={card.src}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ x: '130%', opacity: 0 }}
          transition={{ duration: 0.75, ease: EASE_IN_OUT }}
          className="absolute inset-0 rounded-[2rem] border border-white/50 bg-white/15 backdrop-blur-xl shadow-2xl p-3"
        >
          <img
            src={card.src}
            alt={card.alt}
            className="w-full h-full object-cover rounded-[1.5rem]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
