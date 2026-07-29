import React from 'react';
import { ArrowRight, Briefcase, Sparkles, ShieldCheck, Building2 } from 'lucide-react';
import { motion } from 'motion/react';

interface CorporateCTAProps {
  onOpenCorporateModal: () => void;
  onExploreCourses: () => void;
}

export const CorporateCTA: React.FC<CorporateCTAProps> = ({
  onOpenCorporateModal,
  onExploreCourses,
}) => {
  return (
    <section className="py-16 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#0B1329] p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-2xl border border-slate-800"
        >
          {/* Ambient Lighting FX */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F08B34]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#70C4E8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#70C4E8] text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5 text-[#F08B34]" />
                <span>Enterprise & Organizational Solutions</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Ready to build your team's capability?
              </h2>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
                Talk to us about custom corporate training programs tailored to your organizational goals, industry standards, and workforce size.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-end">
              <a
                href="#courses"
                onClick={onExploreCourses}
                className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-[#F08B34] text-white font-bold text-base shadow-lg hover:bg-[#D9741E] transition-all hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <span>Explore courses</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>

              <button
                onClick={onOpenCorporateModal}
                className="inline-flex items-center justify-center px-6 py-4 rounded-xl border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all hover:-translate-y-0.5 text-center"
              >
                Request corporate training
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
