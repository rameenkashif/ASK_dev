import React, { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';
import { Step } from '../types';
import { Search, FileText, CheckCircle2, LockOpen, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const STEP_ICONS: Record<string, React.ReactNode> = {
  Search: <Search className="w-5 h-5 text-white" />,
  FileText: <FileText className="w-5 h-5 text-white" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-white" />,
  LockOpen: <LockOpen className="w-5 h-5 text-white" />,
};

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section id="how-it-works" className="py-20 bg-[#FAF8F3] relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#D9741E] mb-2 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F08B34]" />
            <span>Seamless Onboarding</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            How it works
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            From initial skill assessment to verified completion in four intuitive steps.
          </p>
        </div>

        {/* Steps Flow Timeline Bar */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-1/8 right-1/8 h-0.5 bg-slate-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const isActive = activeStep === step.number;
              
              return (
                <motion.div
                  key={step.number}
                  whileHover={{ y: -5 }}
                  onClick={() => setActiveStep(step.number)}
                  className={`relative rounded-2xl bg-white p-6 border transition-all duration-300 cursor-pointer flex flex-col items-center text-center ${
                    isActive 
                      ? 'border-[#F08B34] shadow-xl ring-2 ring-[#F08B34]/20' 
                      : 'border-slate-200 shadow-xs hover:border-slate-300'
                  }`}
                >
                  {/* Step Number Circle matching screenshot */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-extrabold shadow-md mb-6 transition-transform duration-300 ${
                      isActive
                        ? 'bg-[#0B1329] text-white scale-110 ring-4 ring-[#F08B34]/30'
                        : 'bg-[#0B1329] text-white'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                    {step.description}
                  </p>

                  {/* Expanded Detail trigger */}
                  <div className={`mt-auto text-xs font-semibold p-2.5 rounded-lg w-full transition-colors ${
                    isActive ? 'bg-[#F08B34]/10 text-[#D9741E]' : 'bg-slate-50 text-slate-500'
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
