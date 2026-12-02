import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, ArrowUpRight, Sparkles } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface NavbarProps {
  onOpenTerms: () => void;
  onNavigateToRegister: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTerms,
  onNavigateToRegister,
}) => {
  const { config } = useHackathonConfig();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'schedule', label: 'Hackathon', href: '#schedule' },
    { id: 'timeline', label: 'Timeline', href: '#timeline' },
    { id: 'prizes', label: 'Prizes', href: '#prizes' },
    { id: 'handbook', label: 'Guidelines', href: '#handbook' },
    { id: 'faqs', label: 'FAQs', href: '#faqs' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const hasUnstopUrl = Boolean(config.links.unstopEventUrl && config.links.unstopEventUrl !== '#');

  const handleRegisterClick = () => {
    if (hasUnstopUrl) {
      window.open(config.links.unstopEventUrl, '_blank', 'noopener,noreferrer');
    } else {
      onNavigateToRegister();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#06152F]/95 backdrop-blur-md border-b border-[#00BFFF]/20 shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Proton Solutions Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#091E42] border border-[#00BFFF]/50 flex items-center justify-center text-[#00BFFF] shadow-electric-glow group-hover:border-[#C6FF3D] transition-colors">
              <Terminal className="w-5 h-5 text-[#00BFFF] group-hover:text-[#C6FF3D] transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-extrabold text-white tracking-tight font-display leading-tight">
                {config.companyName}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#00BFFF] font-mono font-bold">
                {config.companyTagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Active Section Indicator */}
          <nav className="hidden lg:flex items-center gap-5" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 text-xs font-semibold transition-colors ${
                    isActive ? 'text-[#C6FF3D]' : 'text-[#B9DDF5]/85 hover:text-[#00BFFF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#C6FF3D]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Action Button */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <button
              onClick={handleRegisterClick}
              className="px-5 py-2.5 text-xs font-black rounded-xl bg-[#C6FF3D] text-[#06152F] hover:bg-[#b5f524] transition-all duration-200 shadow-neon hover:shadow-neon-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#06152F]" />
              <span>Register Now</span>
              {hasUnstopUrl && <ArrowUpRight className="w-3.5 h-3.5 text-[#06152F]" />}
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleRegisterClick}
              className="md:hidden px-3 py-1.5 text-xs font-extrabold rounded-lg bg-[#C6FF3D] text-[#06152F] cursor-pointer"
            >
              Register Now
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:text-[#00BFFF] hover:bg-[#091E42] cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#00BFFF]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#040E21]/98 backdrop-blur-md border-b border-[#00BFFF]/20 px-6 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-1.5 text-sm font-medium ${
                  activeSection === item.id ? 'text-[#C6FF3D] font-bold' : 'text-[#B9DDF5] hover:text-[#00BFFF]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerms();
              }}
              className="text-left py-1.5 text-sm font-medium text-[#B9DDF5] hover:text-[#00BFFF] cursor-pointer"
            >
              Rules &amp; Terms
            </button>
          </div>

          <div className="pt-4 border-t border-[#B9DDF5]/15">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleRegisterClick();
              }}
              className="w-full py-3 rounded-xl bg-[#C6FF3D] text-[#06152F] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Register Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
