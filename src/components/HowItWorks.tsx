import React, { useState, useRef, useEffect } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';
import { Step } from '../types';
import { Search, FileText, CheckCircle2, LockOpen, ChevronRight } from 'lucide-react';
import { motion, useInView } from 'motion/react';

const STEP_ICONS: Record<string, React.ReactNode> = {
  Search: <Search className="w-5 h-5 text-white" />,
  FileText: <FileText className="w-5 h-5 text-white" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-white" />,
  LockOpen: <LockOpen className="w-5 h-5 text-white" />,
};

// Typewriter Heading for "How it works" with layout space reserved
const HowItWorksTypewriter: React.FC = () => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const fullText = "How it works";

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
    }, 50);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <h2 ref={ref} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight relative">
      {/* Invisible placeholder reserving height & width to prevent layout jump */}
      <span className="invisible select-none pointer-events-none block" aria-hidden="true">
        {fullText}
      </span>
      {/* Typewriter text layer */}
      <span className="absolute top-0 left-0 w-full">
        <span>{displayText}</span>
        {isTyping && <span className="animate-pulse text-[#F08B34] font-normal ml-1">|</span>}
      </span>
    </h2>
  );
};

export const HowItWorks: React.FC = () => {
  const [progressIndex, setProgressIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: false });

  // Auto-advance progress every 1.0 second (1000ms) for a smooth 1s step progression
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setProgressIndex((prev) => (prev + 1) % 7);
    }, 1000);

    return () => clearInterval(interval);
  }, [isInView]);

  // Current step highlighted (1, 2, 3, 4)
  const activeStepNum = Math.floor(progressIndex / 2) + 1;

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 bg-[#FAF8F3] relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#D9741E] mb-2 inline-flex items-center">
            <span>Seamless Onboarding</span>
          </div>
          
          <HowItWorksTypewriter />

          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            From initial skill assessment to verified completion in four intuitive steps.
          </p>
        </div>

        {/* Steps Flow Timeline Bar */}
        <div className="relative">
          {/* Connecting Line Segments (Desktop lg view) */}
          <div className="hidden lg:block absolute top-[52px] left-0 right-0 h-1.5 z-0 px-12 pointer-events-none">
            {/* Segment 0: Between Step 1 (col 1) and Step 2 (col 2) */}
            <div className="absolute left-[15%] w-[20%] h-1.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-[#F08B34] rounded-full transition-all duration-1000 ease-in-out"
                style={{
                  width: progressIndex >= 1 ? '100%' : '0%'
                }}
              />
            </div>

            {/* Segment 1: Between Step 2 (col 2) and Step 3 (col 3) */}
            <div className="absolute left-[40%] w-[20%] h-1.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-[#F08B34] rounded-full transition-all duration-1000 ease-in-out"
                style={{
                  width: progressIndex >= 3 ? '100%' : '0%'
                }}
              />
            </div>

            {/* Segment 2: Between Step 3 (col 3) and Step 4 (col 4) */}
            <div className="absolute left-[65%] w-[20%] h-1.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-[#F08B34] rounded-full transition-all duration-1000 ease-in-out"
                style={{
                  width: progressIndex >= 5 ? '100%' : '0%'
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const isActive = activeStepNum === step.number;
              const isPastOrActive = activeStepNum >= step.number;
              
              return (
                <motion.div
                  key={step.number}
                  whileHover={{ y: -5 }}
                  onClick={() => setProgressIndex((step.number - 1) * 2)}
                  className={`relative rounded-2xl bg-white p-6 border transition-all duration-1000 ease-in-out cursor-pointer flex flex-col items-center text-center overflow-hidden ${
                    isActive 
                      ? 'border-[#F08B34] border-2 shadow-xl ring-4 ring-[#F08B34]/25 scale-[1.02]' 
                      : 'border-slate-200 shadow-xs hover:border-slate-300'
                  }`}
                >
                  {/* Slow loading cover border highlight overlay */}
                  <div 
                    className={`absolute inset-0 rounded-2xl border-2 border-[#F08B34] pointer-events-none transition-all duration-1000 ease-in-out ${
                      isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`} 
                  />

                  {/* Step Number Circle */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-extrabold shadow-md mb-6 transition-all duration-700 ease-in-out z-10 ${
                      isActive
                        ? 'bg-[#F08B34] text-white scale-110 ring-4 ring-[#F08B34]/30 shadow-lg'
                        : isPastOrActive
                          ? 'bg-[#0B1329] text-white ring-2 ring-[#F08B34]/40'
                          : 'bg-[#0B1329] text-white'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 z-10">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4 z-10">
                    {step.description}
                  </p>

                  {/* Expanded Detail trigger */}
                  <div className={`mt-auto text-xs font-semibold p-2.5 rounded-lg w-full transition-all duration-700 z-10 ${
                    isActive ? 'bg-[#F08B34]/15 text-[#D9741E] font-bold' : 'bg-slate-50 text-slate-500'
                  }`}>
                    {step.detail}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
