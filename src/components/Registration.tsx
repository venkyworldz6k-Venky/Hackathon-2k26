import React from 'react';
import {
  ExternalLink,
  MailCheck,
  Code2,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  BookOpen,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface RegistrationProps {
  onOpenTerms: () => void;
}

export const Registration: React.FC<RegistrationProps> = ({ onOpenTerms }) => {
  const { config, setIsAdminOpen } = useHackathonConfig();
  const hasUnstopUrl = Boolean(config.links.unstopEventUrl && config.links.unstopEventUrl !== '#');
  const hasActualRegUrl = Boolean(config.links.actualRegistrationUrl && config.links.actualRegistrationUrl !== '#');
  const hasFormUrl = Boolean(config.links.googleFormUrl && config.links.googleFormUrl !== '#');
  const hasWhatsappUrl = Boolean(config.links.whatsappChannelUrl && config.links.whatsappChannelUrl !== '#');

  const steps = [
    {
      stepNumber: '01',
      title: 'Stage 1 – Initial Registration on Unstop',
      date: '27 November – 14 December 2026',
      description:
        'Register on the official Unstop event page to express your interest as an individual participant or as a team.',
      icon: Sparkles,
      badge: 'Initial Registration',
    },
    {
      stepNumber: '02',
      title: 'Stage 2 – Actual Registration via Official Email',
      date: '15 December – 20 December 2026',
      description:
        'Initially registered candidates receive an official email with the actual registration link and further instructions. Actual registration is mandatory to confirm participation.',
      icon: MailCheck,
      badge: 'Mandatory Confirmation',
    },
    {
      stepNumber: '03',
      title: 'Receive Starter AI Agent Source Code',
      date: '21 December 2026',
      description:
        'Confirmed participants receive the starter AI Agent source code file via email at the start of the three-day hackathon.',
      icon: Code2,
      badge: 'Challenge Kickoff',
    },
  ];

  return (
    <section id="register" className="py-24 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#C6FF3D]/40 text-[#C6FF3D] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TWO-STAGE REGISTRATION PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            How to Register
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base leading-relaxed">
            Participation requires completing both <strong className="text-white">Initial Registration</strong> on Unstop and <strong className="text-[#C6FF3D]">Actual Registration</strong> via the official email invitation.
          </p>
        </div>

        {/* Registration Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.stepNumber}
                className="p-6 rounded-2xl bg-[#091E42] border border-[#00BFFF]/25 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#06152F] border border-[#00BFFF]/40 flex items-center justify-center text-[#00BFFF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#06152F] border border-[#B9DDF5]/20 text-[#B9DDF5]">
                      {step.badge}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#00BFFF] font-bold mb-1">{step.date}</p>
                  <h3 className="text-lg font-bold text-white font-display mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B9DDF5]/85 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actual Registration Important Update & Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-[#091E42] border border-[#00BFFF]/30 space-y-3">
            <span className="text-xs font-mono uppercase text-[#00BFFF] font-bold block">
              ACTUAL REGISTRATION • 15 DECEMBER – 20 DECEMBER 2026
            </span>
            <h3 className="text-lg font-bold text-white font-display">
              Important Update on Actual Registration
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#B9DDF5]/90">
              <li>• Initial registration through Unstop is only the first step.</li>
              <li>• Actual registration is mandatory for final participation.</li>
              <li>• Eligible participants will receive the official registration link through email.</li>
              <li>• Participants must complete the actual registration before the deadline.</li>
              <li>• Confirmation and further hackathon instructions will be shared through official communication channels.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-[#091E42] border border-[#FF4D00]/35 space-y-3">
            <span className="text-xs font-mono uppercase text-[#FF4D00] font-bold block">
              MANDATORY PARTICIPANT NOTICE
            </span>
            <h3 className="text-lg font-bold text-white font-display">
              Important Instructions
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#B9DDF5]/90">
              <li>• Initial registration through Unstop does not confirm final participation.</li>
              <li>• Actual registration is mandatory.</li>
              <li>• Starter AI Agent source code will be shared with confirmed participants through email.</li>
              <li>• Participants must follow official hackathon rules and submission guidelines.</li>
              <li>• Provide a valid email address and regularly check your inbox and spam folder.</li>
            </ul>
          </div>
        </div>

        {/* CTA Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#091E42] border border-[#00BFFF]/40 shadow-electric-glow text-center max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-2">
            Ready for Stage 1 Initial Registration?
          </h3>
          <p className="text-xs sm:text-sm text-[#B9DDF5]/80 mb-6">
            Deadline: <strong className="text-white">{config.initialRegDeadline}</strong> • Both individual and team participation are welcome.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {hasUnstopUrl ? (
              <a
                href={config.links.unstopEventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#C6FF3D] text-[#06152F] font-extrabold text-sm hover:bg-[#b5f524] transition-all shadow-neon flex items-center justify-center gap-2"
              >
                <span>Stage 1: Register on Unstop</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <div className="w-full sm:w-auto flex flex-col items-center gap-2">
                <button
                  disabled
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#06152F] border border-[#FF4D00]/50 text-[#B9DDF5] font-bold text-sm flex items-center justify-center gap-2 opacity-90 cursor-not-allowed"
                >
                  <AlertCircle className="w-4 h-4 text-[#FF4D00]" />
                  <span>Unstop Registration Link Pending Organiser Configuration</span>
                </button>
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="text-xs font-mono text-[#00BFFF] hover:underline cursor-pointer"
                >
                  Organiser? Configure Unstop URL in Settings
                </button>
              </div>
            )}

            {hasActualRegUrl && (
              <a
                href={config.links.actualRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#00BFFF] text-[#06152F] font-extrabold text-sm hover:bg-[#33ccff] transition-all shadow-electric-glow flex items-center justify-center gap-2"
              >
                <MailCheck className="w-4 h-4" />
                <span>Stage 2: Actual Registration (KonfHub)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {hasFormUrl && (
              <a
                href={config.links.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#06152F] border border-[#00BFFF]/50 text-white hover:border-[#00BFFF] text-sm font-semibold flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#00BFFF]" />
                <span>Official Registration Form</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#00BFFF]" />
              </a>
            )}

            {hasWhatsappUrl && (
              <a
                href={config.links.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#06152F] border border-[#C6FF3D]/40 text-[#C6FF3D] hover:border-[#C6FF3D] text-sm font-semibold flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Join WhatsApp Channel</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onOpenTerms}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/25 text-white hover:border-[#00BFFF] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#00BFFF]" />
              <span>View Rules &amp; Guidelines</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
