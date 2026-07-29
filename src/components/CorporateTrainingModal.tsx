import React, { useState } from 'react';
import { X, Building2, Users, CheckCircle2, Sparkles, Send, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CorporateTrainingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CorporateTrainingModal: React.FC<CorporateTrainingModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [teamSize, setTeamSize] = useState<number>(25);
  const [track, setTrack] = useState<string>('Leadership Development');
  const [mode, setMode] = useState<'onsite' | 'virtual' | 'hybrid'>('hybrid');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const estimatedRate = Math.round(teamSize * 180);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-200"
        >
          {/* Header */}
          <div className="bg-[#0B1329] p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 text-[#70C4E8] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-[#F08B34]" />
              <span>Corporate Training Practice</span>
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Request Customized Team Training
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Customized learning programs tailored to your organization's goals, schedules, and metrics.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Proposal Request Received!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  An ASK Development corporate learning advisor will contact <span className="font-bold">{formData.email}</span> within 4 business hours with custom module recommendations.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#F08B34] text-white font-bold text-sm"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Interactive Team Size & Calculator */}
                <div className="p-4 rounded-xl bg-[#FAF8F3] border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                    <span>Estimated Team Size to Upskill</span>
                    <span className="text-[#F08B34] text-sm">{teamSize} Employees</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="250"
                    step="5"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-[#F08B34] cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <span>Small Department (5-15)</span>
                    <span>Enterprise Tier (100+)</span>
                  </div>
                </div>

                {/* Track Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Target Capability Track
                  </label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                  >
                    <option>Leadership Development & Management</option>
                    <option>HR Laws, Compliance & Governance</option>
                    <option>Technical Engineering & Data Analytics</option>
                    <option>Workplace Safety & Ergonomics</option>
                    <option>Customer Experience & Communication</option>
                  </select>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                  />
                  <input
                    type="email"
                    placeholder="Work Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization Name"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Additional specific learning objectives or notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                />

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Free diagnostic session included</span>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#F08B34] text-white font-bold text-sm shadow-md hover:bg-[#D9741E] transition-colors flex items-center gap-2"
                  >
                    <span>Request Proposal</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
