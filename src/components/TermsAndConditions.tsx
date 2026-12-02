import React from 'react';
import { ShieldAlert, CheckCircle2, X, Scale } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const TermsSection: React.FC = () => {
  const { config } = useHackathonConfig();

  return (
    <section id="rules" className="py-20 relative bg-[#06152F] border-t border-[#B9DDF5]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#091E42] border border-[#FF4D00]/40 text-[#FF4D00] text-xs font-mono font-bold mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>RULES &amp; GUIDELINES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            Official Rules &amp; Regulations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {config.termsAndConditions.map((rule, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#091E42] border border-[#B9DDF5]/15 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#00BFFF] flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#B9DDF5]/90 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  const { config } = useHackathonConfig();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040E21]/85 backdrop-blur-md">
      <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#091E42] border border-[#00BFFF]/40 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#06152F] border-b border-[#B9DDF5]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#FF4D00]" />
            <h3 className="text-lg font-bold text-white font-display">
              Official Rules &amp; Guidelines
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#B9DDF5] hover:text-white hover:bg-[#0D2754] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {config.termsAndConditions.map((rule, idx) => (
            <div key={idx} className="flex items-start gap-3 text-sm text-[#B9DDF5]">
              <span className="font-mono text-xs text-[#00BFFF] font-bold mt-0.5">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <p>{rule}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#06152F] border-t border-[#B9DDF5]/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#C6FF3D] text-[#06152F] font-bold text-xs cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
