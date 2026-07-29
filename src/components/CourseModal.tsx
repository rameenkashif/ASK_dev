import React, { useState } from 'react';
import { Course } from '../types';
import { 
  X, 
  Clock, 
  Star, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  ShieldCheck, 
  Share2,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose }) => {
  const [enrolled, setEnrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', org: '' });

  if (!course) return null;

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrolled(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-200"
        >
          {/* Top Banner Header */}
          <div className="relative h-48 sm:h-56 overflow-hidden bg-[#0B1329]">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1329] via-[#0B1329]/50 to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded bg-[#F08B34] text-white text-xs font-bold uppercase">
                  {course.badge}
                </span>
                <span className="text-xs font-bold text-[#70C4E8] uppercase tracking-wider">
                  {course.category}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {course.title}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Meta stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block">Duration</span>
                <span className="font-bold text-slate-900">{course.duration}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Level</span>
                <span className="font-bold text-slate-900">{course.level}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Rating</span>
                <span className="font-bold text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" /> {course.rating} ({course.reviewsCount})
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Enrolled</span>
                <span className="font-bold text-slate-900">{course.participants.toLocaleString()} learners</span>
              </div>
            </div>

            {/* Overview */}
            <div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Course Overview
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {course.description} Designed by ASK Development’s master instructors to bridge theoretical knowledge with hands-on workplace capabilities.
              </p>
            </div>

            {/* Skills You Will Master */}
            <div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Target Competencies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {course.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 p-2 rounded-lg bg-[#FAF8F3] border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#F08B34]" />
                    <span className="font-medium text-slate-800">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enrollment Form */}
            <div className="pt-4 border-t border-slate-200">
              {enrolled ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900">Registration Received!</h4>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    We’ve dispatched your learning syllabus and portal login details to <span className="font-bold">{formData.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnroll} className="space-y-4">
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Quick Course Registration
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                    />
                    <input
                      type="email"
                      placeholder="Work Email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-500">
                      Includes certificate & course toolkit.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-[#F08B34] text-white font-bold text-sm shadow-md hover:bg-[#D9741E] transition-colors"
                    >
                      Complete Enrollment
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
