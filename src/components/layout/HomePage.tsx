import React, { Suspense } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Lazy load all sections for better performance
const HeroSection = React.lazy(() => import('@/components/sections/HeroSection'));
const AboutSection = React.lazy(() => import('@/components/sections/AboutSection'));
const SkillsSection = React.lazy(() => import('@/components/sections/SkillsSection'));
const ProjectsSection = React.lazy(() => import('@/components/sections/ProjectsSection'));
const ContactSection = React.lazy(() => import('@/components/sections/ContactSection'));

const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <Suspense fallback={<LoadingSpinner />}>
        <HeroSection />
      </Suspense>
      
      <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="loading-spinner w-8 h-8"></div></div>}>
        <AboutSection />
      </Suspense>
      
      <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="loading-spinner w-8 h-8"></div></div>}>
        <SkillsSection />
      </Suspense>
      
      <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="loading-spinner w-8 h-8"></div></div>}>
        <ProjectsSection />
      </Suspense>
      
      <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="loading-spinner w-8 h-8"></div></div>}>
        <ContactSection />
      </Suspense>
    </div>
  );
};

export default HomePage;