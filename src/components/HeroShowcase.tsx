import React from 'react';
import { motion } from 'motion/react';

const PROMO_IMAGES = [
  { src: '/promo/training-calendar-2026.jpg', alt: "ASK's 2026 quarterly training calendar" },
  { src: '/promo/hr-compliance-certification.jpg', alt: 'HR Laws, Compliance & Ethics Certification course flyer' },
  { src: '/promo/webinar-personal-reinvention.jpg', alt: 'The Art of Personal Reinvention webinar announcement' },
  { src: '/promo/webinar-calendar-2026.jpg', alt: "2026 Professional Webinar's Calendar" },
];

// Track is the image list duplicated once; animating it up by exactly half its
// height loops seamlessly back to an identical frame at 0%.
const TRACK = [...PROMO_IMAGES, ...PROMO_IMAGES];

export const HeroShowcase: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        animate={{ y: ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      >
        {TRACK.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className="w-full h-auto aspect-video object-cover block"
            loading={i < PROMO_IMAGES.length ? 'eager' : 'lazy'}
          />
        ))}
      </motion.div>
    </div>
  );
};
