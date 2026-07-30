import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';
import { Quote, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll every 4 seconds unless user hovers over the cards
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered]);

  // Extract 3 visible testimonials with circular wrapping (new item enters at left slot 0)
  const getVisibleTestimonials = () => {
    if (TESTIMONIALS.length === 0) return [];
    if (TESTIMONIALS.length <= 3) return TESTIMONIALS;

    const count = TESTIMONIALS.length;
    const idx0 = (count - (currentIndex % count)) % count;
    const idx1 = (idx0 + 1) % count;
    const idx2 = (idx0 + 2) % count;

    return [TESTIMONIALS[idx0], TESTIMONIALS[idx1], TESTIMONIALS[idx2]];
  };

  const visibleTestimonials = getVisibleTestimonials();

  // Center slot reads as the "active" card; the flanking slots recede like a peeking carousel.
  // Scale/opacity/y live on the motion `animate` prop (not CSS classes) so they don't fight the
  // `layout` prop's own transform-based FLIP animation.
  const slotAnimate = (slot: number) =>
    slot === 1
      ? { opacity: 1, x: 0, scale: 1.05, y: 0 }
      : { opacity: 0.7, x: 0, scale: 0.92, y: 12 };
  const slotClasses = (slot: number) => (slot === 1 ? 'lg:z-20 lg:shadow-xl' : 'lg:z-0 lg:shadow-none');

  return (
    <section className="py-20 bg-[#FAF8F3] relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            {/* Pure text badge with no icon */}
            <div className="text-xs font-bold uppercase tracking-widest text-[#D9741E] mb-2 flex items-center">
              <span>Proven Results</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              What learners say
            </h2>
          </div>
        </div>

        {/* Auto-scrolling Testimonials Cards Display (3 Column Grid displaying 3 of 6 cards) */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 overflow-hidden">
            <AnimatePresence mode="popLayout">
              {visibleTestimonials.map((item, slot) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -80, scale: 0.92, y: 12 }}
                  animate={slotAnimate(slot)}
                  exit={{ opacity: 0, x: 80, scale: 0.92, y: 12 }}
                  transition={{
                    duration: 0.5,
                    ease: "linear",
                  }}
                  className={`group rounded-2xl bg-white p-7 sm:p-8 border border-slate-200 shadow-xs transition-shadow duration-300 flex flex-col justify-between ${slotClasses(slot)}`}
                >
                  <div>
                    {/* Badge tag */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[11px] font-bold text-[#F08B34] bg-[#F08B34]/10 px-2.5 py-1 rounded-full">
                        {item.tag}
                      </span>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: item.rating }).map((_, rIdx) => (
                          <Star key={rIdx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>

                    {/* Quote Icon matching orange double mark */}
                    <div className="text-[#F08B34] font-extrabold text-3xl font-serif leading-none mb-3">
                      “
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed font-normal mb-8 italic">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 border border-slate-300 shrink-0">
                      <img
                        src={item.avatar}
                        alt={item.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A]">
                        {item.author}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
