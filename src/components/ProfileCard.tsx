import React from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';

export const ProfileCard: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#161718] border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden group">
      {/* Decorative gradient overlay */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/15 transition-all duration-700"></div>
      
      {/* Avatar Container */}
      <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl bg-gradient-to-br from-primary to-secondary p-1 shadow-2xl mb-6 relative overflow-hidden flex items-center justify-center">
        <div className="w-full h-full bg-[#101112] rounded-xl flex items-center justify-center relative overflow-hidden">
          {/* Profile Image */}
          <img 
            src="/Keerthana.jpeg" 
            alt="Keerthana J" 
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
        {/* Active pulse dot on profile */}
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 bg-secondary rounded-full border-2 border-[#161718] shadow-[0_0_10px_rgba(76,224,134,0.7)] animate-pulse"></div>
      </div>

      {/* Main Info */}
      <div className="space-y-2 mb-6">
        <h2 className="font-display-lg text-2xl md:text-3xl text-on-surface font-extrabold tracking-tight">
          Keerthana J
        </h2>
        <p className="font-body-md text-sm text-primary font-bold uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full w-fit mx-auto">
          Data Analyst
        </p>
        <div className="flex items-center justify-center gap-1.5 text-on-surface-variant/80 text-xs font-label-mono pt-1">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          Coimbatore, Tamil Nadu
        </div>
      </div>

      {/* Contact Grid Info Cards */}
      <div className="w-full space-y-2.5 mb-6 text-left">
        <a 
          href="mailto:keerthanaj.work@gmail.com" 
          className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low/40 border border-white/5 hover:border-primary/30 hover:bg-surface-container-high/40 transition-all text-xs text-on-surface-variant hover:text-on-surface"
        >
          <Mail className="w-4 h-4 text-primary shrink-0" />
          <span className="truncate font-label-mono">keerthanaj.work@gmail.com</span>
        </a>
        
        <a 
          href="tel:+916382893325" 
          className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low/40 border border-white/5 hover:border-primary/30 hover:bg-surface-container-high/40 transition-all text-xs text-on-surface-variant hover:text-on-surface"
        >
          <Phone className="w-4 h-4 text-primary shrink-0" />
          <span className="font-label-mono">+91 6382893325</span>
        </a>
      </div>

      {/* Social Icons Row */}
      <div className="flex items-center justify-center gap-3 w-full mb-6">
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-surface-container/50 border border-white/5 hover:border-primary/45 hover:text-primary transition-all flex items-center justify-center text-on-surface-variant hover:scale-105"
          title="GitHub Profile"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
        </a>
        <a 
          href="https://linkedin.com/in/keerthana-j-322039327" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-surface-container/50 border border-white/5 hover:border-primary/45 hover:text-primary transition-all flex items-center justify-center text-on-surface-variant hover:scale-105"
          title="LinkedIn Profile"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
        </a>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 w-full mt-2">
        <a 
          href="#contact"
          onClick={handleScrollToContact}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#914bf1] text-white rounded-xl font-medium shadow-lg shadow-primary/20 hover:bg-primary-container hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
        >
          Let's Talk
          <Send className="w-4 h-4" />
        </a>
        <a 
          href="https://drive.google.com/file/d/1sTUwRfn0l4KVxUFXgzvbA_4uIWnOPIps/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-surface-container hover:bg-surface-container-high border border-white/5 text-on-surface rounded-xl font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer text-xs"
        >
          View Resume
          <ExternalLink className="w-4 h-4 text-primary" />
        </a>
      </div>
    </div>
  );
};
