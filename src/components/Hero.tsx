import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Play, 
  Users, 
  Award, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  BookOpen,
  Briefcase,
  RotateCcw
} from 'lucide-react';
import { BRAND_COLORS } from '../data/mockData';
import { CountUpNumber } from './CountUpNumber';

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
  const [activeInteractiveTab, setActiveInteractiveTab] = useState<'preview' | 'outcomes' | 'skills'>('preview');
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#FAF8F3]">
      {/* Background Subtle Gradient Blobs using brand colors */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#70C4E8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-[#F08B34]/10 rounded-full blur-3xl pointer-events-none" />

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

          {/* Right Column: Elements coming in from the RIGHT with Ease In-Out */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: animateIn ? 1 : 0, x: animateIn ? 0 : 80 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
              className="relative rounded-2xl bg-white border border-dashed border-slate-300 p-4 sm:p-6 shadow-xl"
            >
              {/* Header Bar inside Showcase Box */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-mono text-slate-400 ml-2">ask-development-lms.v2.4</span>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600">
                  <button
                    onClick={() => setActiveInteractiveTab('preview')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeInteractiveTab === 'preview'
                        ? 'bg-white text-[#F08B34] shadow-xs font-bold'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Live Demo
                  </button>
                  <button
                    onClick={() => setActiveInteractiveTab('outcomes')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeInteractiveTab === 'outcomes'
                        ? 'bg-white text-[#F08B34] shadow-xs font-bold'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Outcomes
                  </button>
                  <button
                    onClick={() => setActiveInteractiveTab('skills')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeInteractiveTab === 'skills'
                        ? 'bg-white text-[#F08B34] shadow-xs font-bold'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Skills Radar
                  </button>
                </div>
              </div>

              {/* Main Interactive Stage */}
              {activeInteractiveTab === 'preview' && (
                <div className="space-y-4">
                  <div className="relative rounded-xl bg-gradient-to-br from-[#0B1329] to-[#1A2850] p-6 text-white overflow-hidden group">
                    <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-[#F08B34]/20 rounded-full blur-2xl group-hover:bg-[#F08B34]/30 transition-all" />

                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 rounded bg-[#F08B34] text-white text-xs font-bold uppercase">
                        Interactive Lab
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        Live Synchronized
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                      Leadership Essentials: Practical Feedback Lab
                    </h3>
                    <p className="text-xs text-slate-300 mb-6">
                      Simulate high-stakes manager conversations with real-time diagnostic scoring.
                    </p>

                    <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 flex items-center justify-between mb-4 border border-white/10">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setIsPlayingDemo(!isPlayingDemo)}
                          className="w-10 h-10 rounded-full bg-[#F08B34] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                        >
                          {isPlayingDemo ? (
                            <span className="font-bold text-xs">PAUSE</span>
                          ) : (
                            <Play className="w-5 h-5 ml-0.5 fill-current" />
                          )}
                        </button>
                        <div>
                          <div className="text-xs font-semibold text-white">Module 3: Non-Defensive Dialogue</div>
                          <div className="text-[11px] text-slate-300">Instructor: Lead Executive Coach</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#70C4E8]">14:20 / 25:00</span>
                    </div>

                    {/* Animated Progress indicator */}
                    <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#F08B34] h-full transition-all duration-1000"
                        style={{ width: isPlayingDemo ? '75%' : '45%' }}
                      />
                    </div>
                  </div>

                  {/* Micro stats inside preview */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <Award className="w-6 h-6 text-[#3DAAD6] shrink-0" />
                      <div>
                        <div className="text-xs text-slate-500 font-medium">Certification</div>
                        <div className="text-sm font-bold text-slate-900">CPD Verified</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-[#F08B34] shrink-0" />
                      <div>
                        <div className="text-xs text-slate-500 font-medium">Skill Mastery</div>
                        <div className="text-sm font-bold text-slate-900">+42% Growth</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeInteractiveTab === 'outcomes' && (
                <div className="space-y-3 p-2">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Corporate Impact Report</h4>
                    <p className="text-xs text-slate-600 mb-3">Average metric changes after 8 weeks of ASK Development courses:</p>
                    
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                          <span>Team Efficiency & Workflow Speed</span>
                          <span className="text-[#F08B34] font-bold"><CountUpNumber value="+38%" /></span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#F08B34] h-full rounded-full w-[88%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                          <span>Compliance Audit Completion</span>
                          <span className="text-[#70C4E8] font-bold"><CountUpNumber value="98.4%" /></span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#70C4E8] h-full rounded-full w-[98%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                          <span>Employee Retention Index</span>
                          <span className="text-[#F08B34] font-bold"><CountUpNumber value="+29%" /></span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#F08B34] h-full rounded-full w-[79%]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeInteractiveTab === 'skills' && (
                <div className="p-3 grid grid-cols-2 gap-2 text-xs">
                  {[
                    'Executive Leadership',
                    'Labor Law & Compliance',
                    'Conflict Negotiation',
                    'Scrum & Agile',
                    'Data Analytics for Managers',
                    'Cross-cultural Comms',
                    'Safety Standards',
                    'Performance Coaching'
                  ].map((skill) => (
                    <div
                      key={skill}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between font-medium text-slate-800 hover:border-[#F08B34] hover:bg-[#F08B34]/5 transition-colors cursor-pointer"
                    >
                      <span>{skill}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#F08B34]" />
                    </div>
                  ))}
                </div>
              )}

              {/* CONTINUOUS FLOATING BADGE 1 with Dynamic Loading Count-up for 12,000+ */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-12 -left-2 sm:-left-6 bg-white border border-slate-200 shadow-xl rounded-xl p-3.5 sm:p-4 flex items-center gap-3 max-w-xs z-30"
              >
                <Users className="w-7 h-7 text-[#F08B34] shrink-0" />
                <div>
                  <div className="text-lg font-extrabold text-[#0F172A] leading-tight">
                    <CountUpNumber value="12000+" />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    professionals trained
                  </div>
                </div>
              </motion.div>

              {/* CONTINUOUS FLOATING BADGE 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-4 bg-[#0B1329] text-white border border-slate-700 shadow-xl rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold z-20"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Active Cohorts: <CountUpNumber value="24" /></span>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
