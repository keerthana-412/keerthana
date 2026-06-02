import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  
  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full py-10 px-6 md:px-16 bg-surface-container-lowest/60 backdrop-blur-2xl border-t border-white/5 mt-auto relative z-20">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <button 
          onClick={() => handleScrollTo('home')}
          className="flex items-center gap-3 cursor-pointer bg-transparent border-none outline-none"
        >
          <span className="w-8 h-8 bg-primary-container/20 rounded-lg flex items-center justify-center border border-primary/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-primary"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
          </span>
          <span className="font-display-md text-lg text-on-surface">Keerthana J</span>
        </button>
        
        {/* Nav Links */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
          <button 
            onClick={() => handleScrollTo('projects')}
            className="text-on-surface-variant font-label-mono text-xs hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
          >
            Portfolio
          </button>
          <button 
            onClick={() => handleScrollTo('tools')}
            className="text-on-surface-variant font-label-mono text-xs hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
          >
            Tools
          </button>
          <button 
            onClick={() => handleScrollTo('experience')}
            className="text-on-surface-variant font-label-mono text-xs hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
          >
            Experience
          </button>
          <button 
            onClick={() => handleScrollTo('blog')}
            className="text-on-surface-variant font-label-mono text-xs hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
          >
            Thoughts
          </button>
          <button 
            onClick={() => handleScrollTo('contact')}
            className="text-on-surface-variant font-label-mono text-xs hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
          >
            Contact
          </button>
        </div>
        
        {/* Right Side */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <span className="text-secondary font-label-mono text-xs flex items-center gap-2 select-none">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_rgba(76,224,134,0.6)]"></span>
            Network Status: Live
          </span>
          <span className="text-on-surface-variant/50 font-label-mono text-[10px]">
            © {year} Keerthana J • Nodes via IPFS
          </span>
        </div>
      </div>
    </footer>
  );
};
