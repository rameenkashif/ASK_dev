import React, { useState, useRef, useEffect } from 'react';
import { TRAINING_SERVICES } from '../data/mockData';
import { TrainingService } from '../types';
import { CountUpNumber } from './CountUpNumber';
import { 
  Briefcase, 
  ShieldCheck, 
  Target, 
  Code2, 
  Monitor, 
  GraduationCap, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';

interface TrainingServicesProps {
  onSelectService: (service: TrainingService) => void;
}

const ICON_COMPONENTS: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-7 h-7 text-[#F08B34]" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7 text-[#3DAAD6]" />,
  Target: <Target className="w-7 h-7 text-[#F08B34]" />,
  Code2: <Code2 className="w-7 h-7 text-[#3DAAD6]" />,
  Monitor: <Monitor className="w-7 h-7 text-[#F08B34]" />,
  GraduationCap: <GraduationCap className="w-7 h-7 text-[#3DAAD6]" />,
};

// Typewriter Heading for Section 2: "Learning designed for real outcomes"
const SectionTypewriterHeading: React.FC = () => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const fullText = "Learning designed for real outcomes";

  useEffect(() => {
    if (!isInView) {
      setDisplayText('');
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayText(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => setIsTyping(false), 1200);
      }
    }, 45); // Smooth typewriter rhythm

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <h2 ref={ref} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight relative">
      {/* Invisible layout placeholder so header height & width are reserved from start */}
      <span className="invisible select-none pointer-events-none block" aria-hidden="true">
        {fullText}
      </span>
      {/* Visible typewriter overlay */}
      <span className="absolute top-0 left-0 w-full">
        <span>{displayText}</span>
        {isTyping && <span className="animate-pulse text-[#F08B34] font-normal ml-1">|</span>}
      </span>
    </h2>
  );
};

export const TrainingServices: React.FC<TrainingServicesProps> = ({ onSelectService }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'corporate' | 'individual'>('all');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const filteredServices = TRAINING_SERVICES.filter((s) => {
    if (activeFilter === 'corporate') return s.badge.toLowerCase().includes('corporate') || s.badge.toLowerCase().includes('enterprise');
    if (activeFilter === 'individual') return s.badge.toLowerCase().includes('track') || s.badge.toLowerCase().includes('diploma');
    return true;
  });

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Typewriter style animation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <SectionTypewriterHeading />
          </div>

          <p className="mt-4 md:mt-0 text-slate-600 max-w-md text-sm sm:text-base">
            Targeted practical tracks crafted by ASK Development to transform workplace competencies across every department.
          </p>
        </div>

        {/* Dynamic Category Filter Controls */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#0B1329] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Learning Tracks
          </button>
          <button
            onClick={() => setActiveFilter('corporate')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeFilter === 'corporate'
                ? 'bg-[#0B1329] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Corporate & Organizational
          </button>
          <button
            onClick={() => setActiveFilter('individual')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeFilter === 'individual'
                ? 'bg-[#0B1329] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Individual & Professional
          </button>
        </div>

        {/* Dynamic Cards Grid with Scroll-Triggered 3-Card Sequential Batches */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const isOrange = idx % 2 === 0;
              const isHovered = hoveredCardId === service.id;
              const badgeBg = isOrange ? 'bg-[#F08B34]/15 text-[#D9741E]' : 'bg-[#70C4E8]/20 text-[#2B8BB5]';
              const borderHover = isOrange ? 'hover:border-[#F08B34]' : 'hover:border-[#70C4E8]';
              
              // batchIndex (0, 1, 2) determines sequential delay within each row of 3 cards
              const batchIndex = idx % 3;

              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, x: 0, y: 65 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.96, y: 30 }}
                  transition={{
                    duration: 0.75,
                    delay: batchIndex * 0.18, // Cards appear one after another from bottom to top sequentially per row
                    ease: "easeInOut", // Smooth ease-in ease-out transition
                  }}
                  onMouseEnter={() => setHoveredCardId(service.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => onSelectService(service)}
                  className={`group relative rounded-2xl bg-white p-7 sm:p-8 border border-slate-200/90 shadow-xs hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between ${borderHover} overflow-hidden`}
                  style={{
                    transform: isHovered ? 'translateY(-8px)' : undefined,
                  }}
                >
                  {/* Dynamic Top Animated Accent Bar on Hover */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 transition-all duration-300 ${
                      isHovered ? (isOrange ? 'bg-[#F08B34]' : 'bg-[#70C4E8]') : 'bg-transparent'
                    }`}
                  />

                  {/* Top Header: Standalone Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="transition-transform duration-300 group-hover:scale-115">
                        {ICON_COMPONENTS[service.iconName]}
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-2xs ${badgeBg}`}>
                        {service.badge}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-3 group-hover:text-[#F08B34] transition-colors leading-snug">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>

                    {/* Highlights Bullet Points */}
                    <div className="space-y-2.5 mb-6 border-t border-slate-100 pt-4">
                      {service.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 transition-transform group-hover:translate-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F08B34] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Card Footer with active learner pulse */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span><CountUpNumber value={service.activeLearners} suffix="+" /> active</span>
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] group-hover:text-[#F08B34] transition-colors">
                      <span>Explore Track</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* Subtle Hover Glow Overlay */}
                  <div 
                    className={`absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${
                      isOrange ? 'bg-[#F08B34]/5' : 'bg-[#70C4E8]/5'
                    }`} 
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
