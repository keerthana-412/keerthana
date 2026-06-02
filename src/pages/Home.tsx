import React, { useEffect, useState } from 'react';
import { ArrowRight, BarChart3, Database, Cpu } from 'lucide-react';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { GlassCard } from '../components/GlassCard';
import { TestimonialSlider } from '../components/TestimonialSlider';

export const Home: React.FC = () => {
  const [roleText, setRoleText] = useState('Data Analyst');
  const [isTyping, setIsTyping] = useState(false);
  const roles = ["Data Analyst", "Data Storyteller", "BI Developer", "SQL Writer"];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setIsTyping(true);
      setTimeout(() => {
        index = (index + 1) % roles.length;
        setRoleText(roles[index]);
        setIsTyping(false);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Completed", value: "5+ Projects", detail: "SQL, Python, Power BI, Excel", icon: <Database className="w-4 h-4 text-primary" /> },
    { label: "Academic Stand", value: "8.32 CGPA", detail: "Rathinam College B.Sc. IT", icon: <BarChart3 className="w-4 h-4 text-primary" /> },
    { label: "Technical Tools", value: "4+ Core Stack", detail: "Python, SQL, Power BI, Excel", icon: <Cpu className="w-4 h-4 text-primary" /> }
  ];

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full text-left space-y-12 page-enter">
      
      {/* Background Particles canvas relative container */}
      <div className="absolute inset-0 z-0 h-[350px] overflow-hidden pointer-events-none rounded-3xl opacity-40">
        <ParticleCanvas />
      </div>

      {/* Hero Body Content */}
      <div className="relative z-10 space-y-6 pt-6">
        
        {/* Availability Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161718]/80 backdrop-blur-md border border-white/5 shadow-md">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_rgba(76,224,134,0.6)]"></span>
          <span className="font-label-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
            Open for Internship &amp; Analyst Positions
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight leading-[1.1] font-black">
          Transforming Raw Data into <br />
          <span className="text-primary italic font-serif">Actionable Strategy</span>.
        </h1>

        {/* Hero Subheadline */}
        <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
          Aspiring Data Analyst passionate about database management, interactive dashboard modeling, and statistics. Fusing analytical frameworks to support business decisions.
        </p>

        {/* Cycler Role Tag */}
        <div className="h-6 flex items-center">
          <p className="font-body-md text-xs text-on-surface-variant">
            Focused on:{' '}
            <span className={`font-bold text-on-surface ml-1 underline decoration-primary/40 underline-offset-4 transition-all duration-300 ${isTyping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              {roleText}
            </span>
          </p>
        </div>
      </div>

      {/* Bento Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
        {stats.map((stat, idx) => (
          <GlassCard 
            key={idx} 
            hoverEffect 
            className="text-left p-5 flex flex-col justify-between bg-[#161718] border-white/5 glow-border hover:border-primary/20"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-surface-container rounded-lg shrink-0">
                  {stat.icon}
                </div>
                <span className="font-label-mono text-[9px] text-on-surface-variant/80 uppercase tracking-widest">{stat.label}</span>
              </div>
              <p className="font-display-lg text-2xl font-extrabold text-on-surface tracking-tight">
                {stat.value}
              </p>
            </div>
            <p className="text-[10px] text-on-surface-variant/60 font-label-mono mt-3 border-t border-white/5 pt-2">{stat.detail}</p>
          </GlassCard>
        ))}
      </div>

      {/* Hero CTA Actions */}
      <div className="relative z-10 flex flex-wrap items-center gap-4">
        <a 
          href="#projects"
          onClick={handleScrollToProjects}
          className="inline-flex items-center justify-center px-6 py-3 bg-[#914bf1] text-white rounded-xl font-medium shadow-lg hover:bg-primary-container hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          View Projects
          <ArrowRight className="w-4 h-4 ml-2" />
        </a>
      </div>

      {/* Testimonials Review Slider */}
      <div className="relative z-10 border-t border-white/5 pt-12 space-y-6">
        <div className="text-left">
          <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Feedback</span>
          <h3 className="font-display-lg text-2xl text-on-surface mt-2">What Others Say</h3>
        </div>
        <TestimonialSlider />
      </div>

    </div>
  );
};
