import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Briefcase } from 'lucide-react';
import { HeroCardStack } from './HeroCardStack';

interface HeroProps {
  onOpenCorporateModal: () => void;
  onExploreCourses: () => void;
  onReplayIntro?: () => void;
  animateIn?: boolean;
}

// Typewriter Headline Component
const FULL_LINE1 = "Training that builds";
const FULL_LINE2 = "real workplace";
const FULL_LINE3 = "capability.";

const TypewriterHeadline: React.FC<{ trigger: boolean }> = ({ trigger }) => {
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [line3, setLine3] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!trigger) {
      setLine1('');
      setLine2('');
      setLine3('');
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    let i = 0;
    const totalLength = FULL_LINE1.length + FULL_LINE2.length + FULL_LINE3.length;

    const interval = setInterval(() => {
      i++;
      if (i <= FULL_LINE1.length) {
        setLine1(FULL_LINE1.slice(0, i));
      } else if (i <= FULL_LINE1.length + FULL_LINE2.length) {
        setLine2(FULL_LINE2.slice(0, i - FULL_LINE1.length));
      } else if (i <= totalLength) {
        setLine3(FULL_LINE3.slice(0, i - FULL_LINE1.length - FULL_LINE2.length));
      }

      if (i >= totalLength) {
        clearInterval(interval);
        setTimeout(() => setIsTyping(false), 1200);
      }
    }, 45); // 45ms per character for smooth visible typing

    return () => clearInterval(interval);
  }, [trigger]);

  const showCursorLine1 = isTyping && line1.length < FULL_LINE1.length;
  const showCursorLine2 = isTyping && line1.length === FULL_LINE1.length && line2.length < FULL_LINE2.length;
  const showCursorLine3 = isTyping && line2.length === FULL_LINE2.length && line3.length <= FULL_LINE3.length;

  return (
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.14] relative">
      {/* Invisible layout reservation layer to prevent layout shifts */}
      <div className="invisible select-none pointer-events-none" aria-hidden="true">
        <span>{FULL_LINE1}</span>
        <br className="hidden sm:inline" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#0F172A] to-[#F08B34]">
          {FULL_LINE2}
        </span>
        {' '}
        <span>{FULL_LINE3}</span>
      </div>

      {/* Visible typewriter overlay layer */}
      <div className="absolute top-0 left-0 w-full">
        <span>{line1}</span>
        {showCursorLine1 && <span className="animate-pulse text-[#F08B34] font-normal ml-0.5">|</span>}
        <br className="hidden sm:inline" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#0F172A] to-[#F08B34]">
          {line2}
        </span>
        {showCursorLine2 && <span className="animate-pulse text-[#F08B34] font-normal ml-0.5">|</span>}
        {' '}
        <span>{line3}</span>
        {showCursorLine3 && <span className="animate-pulse text-[#F08B34] font-normal ml-0.5">|</span>}
      </div>
    </h1>
  );
};

// Dynamic count up component for 12,000+ number badge
const CountUpBadge: React.FC<{ end: number; trigger: boolean }> = ({ end, trigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }

    let start = 0;
    const duration = 1600; // 1.6s
    const startTime = performance.now();
    let frameId: number;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // EaseOutQuart
      const easeOut = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [trigger, end]);

  return <span>{count.toLocaleString()}+</span>;
};

export const Hero: React.FC<HeroProps> = ({
  onOpenCorporateModal,
  onExploreCourses,
  onReplayIntro,
  animateIn = true
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  // Three logo-stripe rectangles drifting upward at different rates as the hero scrolls past.
  const stripeYSlow = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const stripeYMed = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const stripeYFast = useTransform(scrollYProgress, [0, 1], [0, -170]);

  return (
    <section ref={sectionRef} className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#FAF8F3]">
      {/* Background Subtle Gradient Blobs using brand colors */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#70C4E8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-[#F08B34]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Parallax logo-stripe rectangles, ambient brand texture behind the content */}
      <motion.div style={{ y: stripeYSlow }} className="absolute -top-10 left-[8%] w-10 h-[130%] bg-[#70C4E8]/15 -skew-x-12 pointer-events-none" />
      <motion.div style={{ y: stripeYMed }} className="absolute -top-10 left-[13%] w-10 h-[130%] bg-[#F08B34]/15 -skew-x-12 pointer-events-none" />
      <motion.div style={{ y: stripeYFast }} className="absolute -top-10 left-[18%] w-10 h-[130%] bg-[#70C4E8]/15 -skew-x-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-6 space-y-6">
            {/* Main Headline - Typewriter Effect */}
            <TypewriterHeadline trigger={animateIn} />

            {/* Subtitle Paragraph - Fade In */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: animateIn ? 1 : 0, y: animateIn ? 0 : 25 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
              className="text-lg text-slate-600 max-w-xl leading-relaxed font-normal"
            >
              Industry-focused courses, corporate programs, and live workshops for professionals,
              organizations, and students designed by ASK Development’s training practice.
            </motion.p>

            {/* Action Buttons Group - Coming in from the LEFT with Ease In-Out */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: animateIn ? 1 : 0, x: animateIn ? 0 : -80 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
              className="flex flex-col gap-3 pt-2 max-w-xl"
            >
              {/* Row 1: Explore courses + Request corporate training */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Primary Orange Button "Explore courses" */}
                <a
                  href="#courses"
                  onClick={onExploreCourses}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F08B34] text-white font-bold text-base shadow-lg shadow-[#F08B34]/25 hover:bg-[#D9741E] transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
                >
                  <span>Explore courses</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>

                {/* Request Corporate Training Dark Navy Button "Request corporate training" */}
                <button
                  onClick={onOpenCorporateModal}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#0B1329] text-white font-semibold text-base shadow-md hover:bg-[#1A264D] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Briefcase className="w-4 h-4 mr-2 text-[#70C4E8]" />
                  Request corporate training
                </button>
              </div>

              {/* Row 2: Read Articles Outline Button spanning full width of row 1 combined */}
              <a
                href="#articles"
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold text-base shadow-xs hover:border-[#F08B34] hover:text-[#F08B34] transition-all hover:-translate-y-0.5 text-center"
              >
                Read articles
              </a>
            </motion.div>

            {/* Trust Bullet List */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: animateIn ? 1 : 0, x: animateIn ? 0 : -50 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F08B34]" />
                <span>Secure course access</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#70C4E8]" />
                <span>Certificate-ready</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F08B34]" />
                <span>Corporate partnerships</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: fixed-size card stack, glassmorphism frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: animateIn ? 1 : 0, x: animateIn ? 0 : 80 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
            >
              <HeroCardStack className="w-[300px] h-[420px] sm:w-[340px] sm:h-[470px]" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
