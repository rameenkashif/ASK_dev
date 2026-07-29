import React, { useState } from 'react';
import { FEATURED_COURSES } from '../data/mockData';
import { Course } from '../types';
import { 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  Bookmark, 
  Share2, 
  Zap,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedCoursesProps {
  onSelectCourse: (course: Course) => void;
  searchQuery?: string;
}

export const FeaturedCourses: React.FC<FeaturedCoursesProps> = ({ onSelectCourse, searchQuery = '' }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const categories = ['All', 'Leadership', 'HR & Compliance', 'Technical', 'Workshops', 'University'];

  const filteredCourses = FEATURED_COURSES.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <section id="courses" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#D9741E] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F08B34]" />
              <span>Featured Public Courses</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              Start learning today
            </h2>
          </div>

          <a
            href="#courses"
            className="mt-4 md:mt-0 inline-flex items-center text-sm font-bold text-[#F08B34] hover:text-[#D9741E] transition-colors group"
          >
            <span>View all courses</span>
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0B1329] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Cards Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 font-medium">No courses found matching your query.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-3 px-4 py-2 text-xs font-bold text-[#F08B34] underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course, idx) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => onSelectCourse(course)}
                  className="group rounded-2xl bg-[#FAF8F3] border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1.5"
                >
                  {/* Image Graphic Container */}
                  <div className="relative h-48 overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-[#100%] h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#0B1329] text-white text-xs font-bold shadow-md">
                        {course.badge}
                      </span>
                      {course.popular && (
                        <span className="px-2.5 py-1 rounded-md bg-[#F08B34] text-white text-xs font-bold shadow-md flex items-center gap-1 animate-pulse">
                          <Zap className="w-3 h-3 fill-current" />
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => toggleBookmark(e, course.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-md text-slate-700 hover:text-[#F08B34] hover:bg-white transition-colors shadow-sm"
                      aria-label="Bookmark course"
                    >
                      <Bookmark 
                        className={`w-4 h-4 ${bookmarkedIds.includes(course.id) ? 'fill-[#F08B34] text-[#F08B34]' : ''}`} 
                      />
                    </button>

                    {/* Category Label Overlay */}
                    <div className="absolute bottom-3 left-3 text-xs font-bold text-[#70C4E8] uppercase tracking-wider">
                      {course.category}
                    </div>
                  </div>

                  {/* Course Details Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#0F172A] mb-2 leading-snug group-hover:text-[#F08B34] transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed font-normal">
                        {course.description}
                      </p>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {course.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                          >
                            {skill}
                          </span>
                        ))}
                        {course.skills.length > 3 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold text-slate-400">
                            +{course.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Meta Stats */}
                    <div className="pt-4 border-t border-slate-200/80">
                      <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{course.rating} ({course.reviewsCount})</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-600">
                          {course.participants.toLocaleString()} Enrolled
                        </span>

                        <span className="inline-flex items-center text-xs font-bold text-[#F08B34] group-hover:translate-x-0.5 transition-transform">
                          <span>Course details</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};
