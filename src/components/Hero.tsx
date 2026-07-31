import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase } from 'lucide-react';
import { HeroNetwork, NETWORK_SETTLE_MS } from './HeroNetwork';

// The hero starts dimmed, as if the network is powered off, and brightens as the
// network of nodes forms — content is revealed by the illumination, not a plain fade.
const ILLUMINATION_S = NETWORK_SETTLE_MS / 1000;
const HEADLINE_REVEAL = { delay: 2.6, duration: 1.4 };
const PARAGRAPH_REVEAL = { delay: 2.9, duration: 1.3 };
const BUTTONS_REVEAL = { delay: 3.1, duration: 1.3 };
const TRUST_REVEAL = { delay: 3.3, duration: 1.3 };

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
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#FAF8F3]">
      {/* Dims the plain background like the network is powered off, then lifts as it lights up */}
      <motion.div
        initial={{ opacity: 0.62 }}
        animate={
          animateIn
            ? { opacity: [0.62, 0.6, 0.38, 0.15, 0] }
            : { opacity: 0.62 }
        }
        transition={{ duration: ILLUMINATION_S, times: [0, 0.3, 0.55, 0.8, 1], ease: 'easeOut' }}
        className="absolute inset-0 bg-[#0F172A] pointer-events-none z-0"
      />

      {/* Interactive node network: floats, forms connections, then breathes gently in place. Sits above
          the dimming overlay so its glow reads clearly. Hidden on narrow phones where there's no room to
          keep it clear of the text. */}
      <HeroNetwork trigger={animateIn} className="hidden sm:block z-10" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-6">
        {/* Main Headline - stays dim/soft-focus until the network is well underway, then comes into focus */}
        <motion.div
          initial={{ opacity: 0.15, filter: 'blur(6px)' }}
          animate={
            animateIn
              ? { opacity: 1, filter: 'blur(0px)' }
              : { opacity: 0.15, filter: 'blur(6px)' }
          }
          transition={{ ...HEADLINE_REVEAL, ease: 'easeOut' }}
        >
          <TypewriterHeadline trigger={animateIn} />
        </motion.div>

        {/* Subtitle Paragraph - Fade In */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: animateIn ? 1 : 0, y: animateIn ? 0 : 25 }}
          transition={{ ...PARAGRAPH_REVEAL, ease: [0.65, 0, 0.35, 1] }}
          className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed font-normal"
        >
          Industry-focused courses, corporate programs, and live workshops for professionals,
          organizations, and students designed by ASK Development’s training practice.
        </motion.p>

        {/* Action Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: animateIn ? 1 : 0, y: animateIn ? 0 : 30 }}
          transition={{ ...BUTTONS_REVEAL, ease: [0.65, 0, 0.35, 1] }}
          className="flex flex-col gap-3 pt-2 max-w-xl mx-auto"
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: animateIn ? 1 : 0, y: animateIn ? 0 : 20 }}
          transition={{ ...TRUST_REVEAL, ease: [0.65, 0, 0.35, 1] }}
          className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium"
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
    </section>
  );
};
