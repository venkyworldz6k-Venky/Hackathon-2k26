import React from 'react';
import { Sparkles, ArrowRight, ExternalLink } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface FinalCTAProps {
  onNavigateToRegister: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigateToRegister }) => {
  const { config } = useHackathonConfig();
  const hasUnstopUrl = Boolean(config.links.unstopEventUrl && config.links.unstopEventUrl !== '#');

  return (
    <section className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient opacity-80 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#091E42]/90 border border-[#00BFFF]/40 shadow-electric-glow">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#00BFFF] font-bold mb-3">
            PROTON SOLUTIONS • {config.eventTagline}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight mb-4">
            Ready to Transform an AI Agent?
          </h2>
          <p className="text-base sm:text-lg text-[#B9DDF5] max-w-2xl mx-auto mb-8 leading-relaxed">
            Take the challenge, improve an AI Agent and showcase your skills in the world of Agentic AI!
          </p>

          {hasUnstopUrl ? (
            <a
              href={config.links.unstopEventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-xl bg-[#C6FF3D] text-[#06152F] font-black text-base sm:text-lg tracking-wide hover:bg-[#b5f524] transition-all duration-200 shadow-neon hover:shadow-neon-lg transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-5 h-5" />
              <span>REGISTER NOW ON UNSTOP</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          ) : (
            <button
              onClick={onNavigateToRegister}
              className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-xl bg-[#C6FF3D] text-[#06152F] font-black text-base sm:text-lg tracking-wide hover:bg-[#b5f524] transition-all duration-200 shadow-neon hover:shadow-neon-lg transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>REGISTER NOW ON UNSTOP</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
