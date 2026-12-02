import React from 'react';
import { X, Lock } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const { config } = useHackathonConfig();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040E21]/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#091E42] border border-[#00BFFF]/40 shadow-2xl flex flex-col text-white overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-[#06152F] border-b border-[#B9DDF5]/15 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00BFFF]/15 border border-[#00BFFF]/35 flex items-center justify-center text-[#00BFFF]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase text-[#00BFFF] font-bold">{config.companyName}</p>
              <h3 className="text-lg font-bold text-white font-display">
                Privacy Policy &amp; Data Protection
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#B9DDF5] hover:text-white hover:bg-[#0D2754] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-xs sm:text-sm text-[#B9DDF5]/90 leading-relaxed">
          <div>
            <h4 className="font-bold text-white mb-1.5 font-display text-sm">1. Information We Collect</h4>
            <p>
              Participant details submitted during Initial Registration (Unstop) and Actual Registration (official email invitation) are used exclusively to verify eligibility, deliver the starter AI Agent source code, evaluate submissions, and issue certificates and prizes.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-1.5 font-display text-sm">2. Use of Information</h4>
            <p>
              {config.companyName} uses participant information solely for event communications, technical challenge administration, evaluation, and winner announcements. We do not sell or monetize participant data.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-1.5 font-display text-sm">3. Contact</h4>
            <p>
              For privacy or data inquiries, contact us at{' '}
              <code className="text-[#C6FF3D]">{config.links.email || 'our official email'}</code>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-[#06152F] border-t border-[#B9DDF5]/15 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#C6FF3D] text-[#06152F] font-bold text-xs sm:text-sm hover:bg-[#b5f524] transition-colors cursor-pointer"
          >
            Close Policy
          </button>
        </div>
      </div>
    </div>
  );
};
