import React, { useState } from 'react';
import { GitFork, ExternalLink, X, Calendar, UserCheck } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { projectsData } from '../data/projects';
import type { Project } from '../data/projects';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = ['All', 'SQL', 'Python', 'Power BI', 'Excel', 'Viz'];

  const filteredProjects = projectsData.filter(project => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Viz') {
      return project.techStack.includes('D3.js') || project.techStack.includes('Recharts') || project.techStack.includes('Power BI') || project.techStack.includes('Matplotlib') || project.techStack.includes('Data Viz');
    }
    return project.techStack.some(tech => tech.toLowerCase().includes(activeFilter.toLowerCase()));
  });

  return (
    <div className="w-full relative z-10 text-left flex flex-col space-y-8">
      
      {/* Page Header */}
      <header>
        <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">My Work</span>
        <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">
          Recent Projects and Achievements
        </h2>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
          A curated collection of data cleaning pipelines, predictive machine learning models, and interactive analytics dashboards. Click a card to read the complete case study.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-2 select-none">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              px-4 py-1.5 rounded-full border text-[10px] font-label-mono tracking-wider transition-all duration-300 cursor-pointer
              ${activeFilter === filter
                ? 'bg-primary/10 border-primary text-primary font-bold shadow-md'
                : 'border-white/5 text-on-surface-variant hover:border-primary/50 hover:text-primary'}
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(project => (
          <GlassCard
            key={project.id}
            hoverEffect
            onClick={() => setSelectedProject(project)}
            className="overflow-hidden p-6 flex flex-col h-full border-white/10 text-left justify-between"
          >
            {/* Project Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded text-[9px] font-label-mono uppercase tracking-wider border ${project.difficultyColor}`}>
                  {project.level}
                </span>
              </div>
              
              <div>
                <h3 className="font-headline-lg text-lg text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>
            
            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-1.5 mt-6">
              {project.techStack.map(tech => (
                <span 
                  key={tech} 
                  className="px-2.5 py-1 rounded bg-surface-container-high/60 border border-white/5 font-label-mono text-[9px] text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Case Study Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-fade-in">
          <div 
            className="glass-card w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 md:p-8 rounded-2xl border-white/10 shadow-2xl relative animate-scale-up"
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 mb-6">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-md text-[10px] font-label-mono border ${selectedProject.difficultyColor}`}>
                  {selectedProject.level}
                </span>
                <span className="font-label-mono text-xs text-on-surface-variant flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-primary" /> Case Study 2026
                </span>
              </div>
              <h2 className="font-display-lg text-2xl md:text-3xl text-on-surface">
                {selectedProject.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map(tech => (
                  <span key={tech} className="px-3 py-1 rounded bg-surface-container border border-white/5 font-label-mono text-xs text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Case Study Narrative */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Problem & Methodology (Spans 2 cols) */}
              <div className="md:col-span-2 space-y-6 text-left">
                <div>
                  <h4 className="font-headline-lg text-primary font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-primary rounded-full"></span> 1. The Challenge
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-headline-lg text-primary font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-primary rounded-full"></span> 2. Analytics Methodology
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {selectedProject.caseStudy.methodology}
                  </p>
                </div>
                <div>
                  <h4 className="font-headline-lg text-primary font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-primary rounded-full"></span> 3. Strategic Outcomes
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {selectedProject.caseStudy.results}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Side Panel (Spans 1 col) */}
              <div className="md:col-span-1 p-5 rounded-xl bg-surface-container-low border border-white/5 h-fit text-left">
                <h4 className="font-headline-lg text-secondary font-bold text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" /> Impact Metrics
                </h4>
                <ul className="space-y-4">
                  {selectedProject.caseStudy.metrics.map((metric, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-secondary font-bold text-sm font-label-mono">✓</span>
                      <span className="text-on-surface-variant text-xs leading-relaxed">{metric}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-2.5">
                  {selectedProject.githubUrl && (
                    <a 
                      href={selectedProject.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest border border-white/10 font-label-mono text-xs text-on-surface transition-colors"
                    >
                      <GitFork className="w-4 h-4" /> Code Repository
                    </a>
                  )}
                  <button 
                    onClick={() => {
                      alert("Simulating redirect to interactive dashboard demo. In production, this opens the live pipeline visualizer.");
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-inverse-primary font-label-mono text-xs font-bold transition-all"
                  >
                    <ExternalLink className="w-4 h-4" /> Launch Live Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
