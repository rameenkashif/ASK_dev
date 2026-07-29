import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { TrainingServices } from './components/TrainingServices';
import { FeaturedCourses } from './components/FeaturedCourses';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { CorporateCTA } from './components/CorporateCTA';
import { Footer } from './components/Footer';

import { CourseModal } from './components/CourseModal';
import { CorporateTrainingModal } from './components/CorporateTrainingModal';
import { LoginModal } from './components/LoginModal';
import { SearchModal } from './components/SearchModal';
import { IntroCurtain } from './components/IntroCurtain';

import { Course, TrainingService } from './types';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isCorporateModalOpen, setIsCorporateModalOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [hasStartedReveal, setHasStartedReveal] = useState<boolean>(false);
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(false);

  const handleSelectService = (service: TrainingService) => {
    setIsCorporateModalOpen(true);
  };

  const handleExploreCourses = () => {
    const element = document.getElementById('courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplayIntro = () => {
    setHasStartedReveal(false);
    setIsIntroComplete(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#0F172A] flex flex-col font-sans selection:bg-[#F08B34]/20 selection:text-[#F08B34] relative">
      {/* Orange 4-Rectangle Intro Curtain Reveal */}
      {!isIntroComplete && (
        <IntroCurtain
          onStartReveal={() => setHasStartedReveal(true)}
          onComplete={() => setIsIntroComplete(true)}
        />
      )}

      {/* Navigation Header */}
      <Navbar
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenCorporateModal={() => setIsCorporateModalOpen(true)}
        onOpenCourseSearch={() => setIsSearchModalOpen(true)}
        onReplayIntro={handleReplayIntro}
        activeSection="courses"
        animateIn={hasStartedReveal}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenCorporateModal={() => setIsCorporateModalOpen(true)}
          onExploreCourses={handleExploreCourses}
          onReplayIntro={handleReplayIntro}
          animateIn={hasStartedReveal}
        />

        {/* Stats Ticker / Metrics Bar */}
        <StatsBar />

        {/* Training Services Grid with Continuous Animating Cards */}
        <TrainingServices onSelectService={handleSelectService} />

        {/* Featured Public Courses Grid with Filters */}
        <FeaturedCourses onSelectCourse={(course) => setSelectedCourse(course)} />

        {/* How It Works Pipeline */}
        <HowItWorks />

        {/* Testimonials Carousel */}
        <Testimonials />

        {/* Corporate Capability CTA */}
        <CorporateCTA
          onOpenCorporateModal={() => setIsCorporateModalOpen(true)}
          onExploreCourses={handleExploreCourses}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />

      <CorporateTrainingModal
        isOpen={isCorporateModalOpen}
        onClose={() => setIsCorporateModalOpen(false)}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectCourse={(course) => setSelectedCourse(course)}
      />
    </div>
  );
}
