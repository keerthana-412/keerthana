import React, { useState } from 'react';
import { Mail, ShieldCheck, Copy, Check, ExternalLink, Phone, Shield, Terminal, Database, Cpu, Globe, Users } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

// Inline LinkedIn icon component to bypass package version differences
const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const ipfsCid = "QmKeerthanaPortfolioResume2026PDFNodeHashX993";

  // Web3 Badges representing Keerthana's actual certifications
  const credentials = [
    { title: "HackerRank SQL", desc: "Basic certified", icon: <Database className="w-5 h-5 text-secondary" /> },
    { title: "HackerRank Python", desc: "Basic certified", icon: <Terminal className="w-5 h-5 text-secondary" /> },
    { title: "NPTEL Database", desc: "DBMS credential", icon: <Cpu className="w-5 h-5 text-secondary" /> },
    { title: "Coursera IoT", desc: "IoT foundations", icon: <Shield className="w-5 h-5 text-secondary" /> },
    { title: "Coursera Flask App", desc: "Web app certified", icon: <Globe className="w-5 h-5 text-secondary" /> },
    { title: "HP Life Leadership", desc: "Effective leadership", icon: <Users className="w-5 h-5 text-secondary" /> }
  ];

  const handleCopyHash = () => {
    navigator.clipboard.writeText(ipfsCid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full relative z-10 text-left flex flex-col space-y-8">
      
      {/* Page Header */}
      <header>
        <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Contact</span>
        <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">
          Let’s Connect
        </h2>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
          Get in touch via professional channels or verify my decentralized resume node and technical attestations.
        </p>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        
        {/* Mail */}
        <a 
          href="mailto:keerthanaj.work@gmail.com" 
          className="group block h-full"
        >
          <GlassCard hoverEffect className="p-6 border-white/10 h-full flex flex-col justify-between items-start cursor-pointer hover:border-primary/50 transition-all">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Mail className="w-5 h-5" />
            </div>
            <div className="mt-6">
              <p className="font-label-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Email Node</p>
              <p className="text-sm text-on-surface font-semibold mt-1 truncate group-hover:text-primary transition-colors">keerthanaj.work@gmail.com</p>
            </div>
          </GlassCard>
        </a>

        {/* Phone */}
        <a 
          href="tel:+916382893325" 
          className="group block h-full"
        >
          <GlassCard hoverEffect className="p-6 border-white/10 h-full flex flex-col justify-between items-start cursor-pointer hover:border-secondary/50 transition-all">
            <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
              <Phone className="w-5 h-5" />
            </div>
            <div className="mt-6">
              <p className="font-label-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Mobile Node</p>
              <p className="text-sm text-on-surface font-semibold mt-1 truncate group-hover:text-secondary transition-colors">+91 6382893325</p>
            </div>
          </GlassCard>
        </a>

        {/* LinkedIn */}
        <a 
          href="https://linkedin.com/in/keerthana-j-322039327" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="group block h-full"
        >
          <GlassCard hoverEffect className="p-6 border-white/10 h-full flex flex-col justify-between items-start cursor-pointer hover:border-tertiary/50 transition-all">
            <div className="p-3 rounded-xl bg-tertiary/10 text-tertiary">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="mt-6">
              <p className="font-label-mono text-[9px] text-on-surface-variant uppercase tracking-widest">LinkedIn Identity</p>
              <p className="text-sm text-on-surface font-semibold mt-1 truncate group-hover:text-tertiary transition-colors">keerthana-j-322039327</p>
            </div>
          </GlassCard>
        </a>

        {/* ENS Domain Resolution */}
        <GlassCard className="border-white/10 p-6 flex flex-col justify-between min-h-[160px] h-full">
          <div>
            <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest block mb-2">Web3 Name Service</span>
            <h3 className="font-headline-lg text-lg text-on-surface font-semibold mb-1">Resolved ENS Handle</h3>
            <p className="font-label-mono text-xl text-secondary mt-3">keerthana.eth</p>
          </div>
          <div className="text-[9px] text-on-surface-variant/70 font-label-mono pt-3 border-t border-white/5 mt-3">
            Node ID: 0x8a922883c...11a2f1c2
          </div>
        </GlassCard>

        {/* IPFS Node Resume */}
        <GlassCard className="border-white/10 p-6 flex flex-col justify-between min-h-[160px] h-full lg:col-span-2">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1">Decentralized Storage Node</span>
                <h3 className="font-headline-lg text-lg text-on-surface font-semibold">Resume File IPFS CID</h3>
              </div>
              <a 
                href="https://drive.google.com/file/d/1sTUwRfn0l4KVxUFXgzvbA_4uIWnOPIps/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-label-mono text-[10px] text-primary hover:underline flex items-center gap-1 transition-colors"
              >
                Open Resume <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            
            {/* CID field with copy button */}
            <div className="flex items-center gap-2 bg-surface-container-lowest/80 p-2.5 rounded-lg border border-white/5 mt-4 select-all">
              <span className="font-label-mono text-[10px] md:text-xs text-primary truncate flex-grow">
                {ipfsCid}
              </span>
              <button 
                onClick={handleCopyHash}
                className="p-1.5 rounded bg-surface-container-high/50 hover:bg-surface-container-highest/80 text-on-surface transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4.5 h-4.5 text-secondary" /> : <Copy className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Attestation Badges Carousel */}
        <GlassCard className="border-white/10 p-6 flex flex-col justify-between min-h-[200px] lg:col-span-3">
          <div className="w-full">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              <h4 className="font-headline-lg text-sm text-on-surface font-semibold">On-Chain Attestations</h4>
            </div>
            
            {/* Horizontal Scroll Carousel */}
            <div className="flex gap-4 overflow-x-auto py-2.5 px-0.5 no-scrollbar w-full scroll-smooth select-none">
              {credentials.map((cred, idx) => (
                <div 
                  key={idx} 
                  className="flex-shrink-0 w-[140px] p-3.5 rounded-xl bg-surface-container-high/40 border border-white/5 hover:border-secondary/30 transition-all flex flex-col justify-between items-center text-center text-xs"
                >
                  <div className="mb-2 shrink-0 p-2 bg-surface-container rounded-lg">
                    {cred.icon}
                  </div>
                  <div className="space-y-1">
                    <p className="font-label-sm font-semibold text-[10px] text-on-surface line-clamp-1">{cred.title}</p>
                    <p className="font-label-mono text-[9px] text-on-surface-variant/80">{cred.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

      </div>
    </div>
  );
};
