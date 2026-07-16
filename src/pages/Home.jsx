import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Experience } from '../components/sections/Experience';
import { Projects } from '../components/sections/Projects';
import { Services } from '../components/sections/Services';
import { Certificates } from '../components/sections/Certificates';
import { Testimonials } from '../components/sections/Testimonials';
import { GitHubSection } from '../components/sections/GitHubSection';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/Footer';

import { LoadingScreen } from '../components/LoadingScreen';
import { CustomCursor } from '../components/CustomCursor';
import { Noise } from '../components/Noise';
import { ScrollIndicator } from '../components/ScrollIndicator';
import { BackgroundAudio } from '../components/BackgroundAudio';
import { CommandPalette } from '../components/CommandPalette';
import { ParticleBackground } from '../components/ParticleBackground';

export const Home = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Page Pre-Loader */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative min-h-screen text-white overflow-hidden bg-dark-300 selection:bg-accent-cyan/30 selection:text-white">
          {/* Aesthetic overlays */}
          <Noise />
          <CustomCursor />
          <ScrollIndicator />
          <BackgroundAudio />
          <CommandPalette />
          
          {/* Performance-optimized Interactive Background particles */}
          <ParticleBackground />

          {/* Sticky glass headers */}
          <Navbar />

          {/* Sections List */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Services />
            <Certificates />
            <Testimonials />
            <GitHubSection />
            <Contact />
          </main>

          {/* Footer details */}
          <Footer />
        </div>
      )}
    </>
  );
};
export default Home;
