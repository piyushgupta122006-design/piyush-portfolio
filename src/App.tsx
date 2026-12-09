import React from 'react';
import { IntroPreloader } from './components/ui/intro-preloader';
import SwarmParticles from './components/ui/SwarmParticles';
import Hero from './components/Hero';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import JourneySection from './components/sections/JourneySection';
import CertificatesSection from './components/sections/CertificatesSection';
import TechLabSection from './components/sections/TechLabSection';
import ContactSection from './components/sections/ContactSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useSmoothScroll();

  return (
    <>
      <IntroPreloader />
      <SwarmParticles />
      <main className="relative z-10 w-full min-h-screen bg-transparent text-[#F4F4F5] selection:bg-[#FF6B00] selection:text-[#07080A]">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <JourneySection />
        <CertificatesSection />
        <TechLabSection />
        <ContactSection />
      </main>
    </>
  );
};

export default App;
