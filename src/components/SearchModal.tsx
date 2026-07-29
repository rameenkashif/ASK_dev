import React, { useState } from 'react';
import { Search, X, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { FEATURED_COURSES } from '../data/mockData';
import { Course } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCourse: (course: Course) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectCourse }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = FEATURED_COURSES.filter(
    (c) =>
      query.trim() === '' ||
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
        >
          {/* Search Bar Input */}
          <div className="p-4 border-b border-slate-200 flex items-center gap-3">
            <Search className="w-5 h-5 text-[#F08B34]" />
            <input
              type="text"
              autoFocus
              placeholder="Search courses by skill (e.g. Leadership, Compliance, Data)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-base font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-3 space-y-2">
            {results.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">
                No matching courses found for "{query}". Try searching "Leadership" or "HR".
              </div>
            ) : (
              results.map((course) => (
                <div
                  key={course.id}
                  onClick={() => {
                    onSelectCourse(course);
                    onClose();
                  }}
                  className="p-3 rounded-xl hover:bg-[#FAF8F3] border border-transparent hover:border-slate-200 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F08B34]/10 text-[#F08B34] flex items-center justify-center font-bold text-xs shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#F08B34] transition-colors">
                        {course.title}
                      </div>
                      <div className="text-xs text-slate-500 font-medium">
                        {course.category} • {course.duration}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F08B34] group-hover:translate-x-1 transition-all" />
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
