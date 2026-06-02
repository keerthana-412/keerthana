import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [walletState, setWalletState] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', target: 'home' },
    { label: 'Portfolio', target: 'projects' },
    { label: 'Tools', target: 'tools' },
    { label: 'Experience', target: 'experience' },
    { label: 'Thoughts', target: 'blog' },
    { label: 'Contact', target: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple intersection tracker
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.target);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConnectWallet = () => {
    if (walletState === 'disconnected') {
      setWalletState('connecting');
      setTimeout(() => {
        setWalletState('connected');
      }, 1200);
    } else if (walletState === 'connected') {
      setWalletState('disconnected');
    }
  };

  const handleScrollTo = (targetId: string) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 max-w-[1440px] mx-auto mt-3 px-3 md:px-4">
      <div className={`glass-nav rounded-2xl px-5 md:px-6 py-2.5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'shadow-2xl border-white/12' : 'shadow-xl'
      }`}>
        {/* Brand */}
        <button 
          onClick={() => handleScrollTo('home')}
          className="font-display-md text-xl md:text-2xl text-primary tracking-tight font-semibold hover:opacity-80 transition-opacity flex items-center gap-2 cursor-pointer bg-transparent border-none outline-none"
        >
          <span className="w-7 h-7 bg-primary-container/20 rounded-lg flex items-center justify-center border border-primary/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-primary"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
          </span>
          Keerthana J
        </button>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScrollTo(item.target)}
              className={`
                text-sm font-medium transition-all duration-300 relative px-3.5 py-2 rounded-lg cursor-pointer
                ${activeSection === item.target 
                  ? 'text-primary bg-primary/8 font-semibold' 
                  : 'text-on-surface-variant hover:text-primary hover:bg-white/5'}
              `}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Trailing Action & Wallet Connector */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={handleConnectWallet}
            className={`
              inline-flex items-center justify-center border font-label-mono text-xs px-4 py-2 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer
              ${walletState === 'connected' 
                ? 'bg-secondary/10 text-secondary border-secondary/30 shadow-[0_0_12px_rgba(76,224,134,0.15)]' 
                : 'bg-primary-container/15 text-primary border-primary/25 hover:bg-primary-container/25'}
            `}
          >
            {walletState === 'connecting' && (
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping mr-2"></span>
            )}
            {walletState === 'connected' && (
              <span className="w-2 h-2 rounded-full bg-secondary mr-2 shadow-[0_0_6px_rgba(76,224,134,0.6)]"></span>
            )}
            {walletState === 'disconnected' && (
              <span className="w-2 h-2 rounded-full bg-outline mr-2"></span>
            )}
            {walletState === 'connecting' && 'Connecting...'}
            {walletState === 'connected' && 'keerthana.eth'}
            {walletState === 'disconnected' && 'Connect ENS'}
          </button>

          {walletState === 'connected' && (
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-container to-secondary-container border border-white/15 overflow-hidden cursor-pointer hover:ring-2 ring-primary/50 transition-all flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-primary"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 10h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="16" cy="15" r="1" /></svg>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-on-surface p-1.5 hover:text-primary transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden mt-2 mx-1 p-5 glass-card rounded-2xl flex flex-col gap-3 shadow-2xl animate-scale-up">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScrollTo(item.target)}
              className={`
                text-base font-semibold py-2.5 px-3 rounded-lg transition-all text-left cursor-pointer
                ${activeSection === item.target ? 'text-primary bg-primary/8' : 'text-on-surface-variant hover:text-primary hover:bg-white/5'}
              `}
            >
              {item.label}
            </button>
          ))}
          <div className="h-px bg-white/8 my-1"></div>
          <button
            onClick={() => {
              handleConnectWallet();
              setIsOpen(false);
            }}
            className={`
              flex items-center border font-label-mono text-xs px-4 py-2.5 rounded-xl transition-all w-full justify-center cursor-pointer
              ${walletState === 'connected' 
                ? 'bg-secondary/10 text-secondary border-secondary/30' 
                : 'bg-primary-container/15 text-primary border-primary/25'}
            `}
          >
            {walletState === 'connected' && <span className="w-2 h-2 rounded-full bg-secondary mr-2"></span>}
            {walletState === 'connecting' && 'Connecting...'}
            {walletState === 'connected' && 'keerthana.eth'}
            {walletState === 'disconnected' && 'Connect ENS'}
          </button>
        </div>
      )}
    </nav>
  );
};
