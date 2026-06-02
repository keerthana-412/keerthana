import React from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProfileCard } from './components/ProfileCard';
import { FAQAccordion } from './components/FAQAccordion';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Tools } from './pages/Tools';
import { Timeline } from './pages/Timeline';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen relative bg-[#101112] text-white select-none noise-overlay">
      
      {/* Floating Capsule Navbar */}
      <Navbar />

      {/* Single Landing Page Grid Wrapper */}
      <main className="flex-grow max-w-[1240px] mx-auto w-full px-6 py-28 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Sticky Left Sidebar Biography Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 z-20">
            <ProfileCard />
          </aside>
          
          {/* Scrollable Right Sections Panel */}
          <div className="lg:col-span-8 space-y-20">
            <section id="home" className="scroll-mt-28">
              <Home />
            </section>
            
            <section id="projects" className="scroll-mt-28 border-t border-white/5 pt-16">
              <Projects />
            </section>
            
            <section id="tools" className="scroll-mt-28 border-t border-white/5 pt-16">
              <Tools />
            </section>
            
            <section id="experience" className="scroll-mt-28 border-t border-white/5 pt-16">
              <Timeline />
            </section>
            
            <section id="blog" className="scroll-mt-28 border-t border-white/5 pt-16">
              <Blog />
            </section>
            
            <section id="faqs" className="scroll-mt-28 border-t border-white/5 pt-16">
              <div className="space-y-8">
                <div className="text-left">
                  <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Inquiries</span>
                  <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2">
                    Frequently Asked Questions
                  </h2>
                </div>
                <FAQAccordion />
              </div>
            </section>
            
            <section id="contact" className="scroll-mt-28 border-t border-white/5 pt-16 pb-12">
              <Contact />
            </section>
          </div>
          
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default App;
