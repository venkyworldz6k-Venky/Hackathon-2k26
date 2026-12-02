import React from 'react';
import {
  BookOpen,
  FileDown,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  Code2,
  Calendar,
  UploadCloud,
  Award,
  ShieldAlert,
  HelpCircle,
} from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface HandbookProps {
  onOpenTerms: () => void;
}

export const Handbook: React.FC<HandbookProps> = ({ onOpenTerms }) => {
  const { config, setIsAdminOpen } = useHackathonConfig();
  const hasPdfUrl = Boolean(config.handbookPdfUrl && config.handbookPdfUrl.trim() !== '' && config.handbookPdfUrl !== '#');

  const handbookSections = [
    {
      title: 'Event Guidelines',
      desc: 'Core participation standards, ethical AI usage, and online conduct.',
      icon: ShieldAlert,
    },
    {
      title: 'Registration Process',
      desc: 'Two-stage process: Initial Unstop registration & mandatory Stage 2 confirmation.',
      icon: ClipboardList,
    },
    {
      title: 'Technical Instructions',
      desc: 'How to analyse, enhance, and extend the starter AI Agent source code.',
      icon: Code2,
    },
    {
      title: 'Development Schedule',
      desc: 'Three-day sprint structure (21–23 Dec 2026) and milestone checkpoints.',
      icon: Calendar,
    },
    {
      title: 'Submission Requirements',
      desc: 'Enhanced source code, technical documentation, and validation requirements.',
      icon: UploadCloud,
    },
    {
      title: 'Evaluation Criteria',
      desc: 'Scoring on technical implementation, functionality, innovation, code quality, and performance.',
      icon: Award,
    },
    {
      title: 'Competition Rules',
      desc: 'Originality policy, disqualification terms, and organiser governance.',
      icon: BookOpen,
    },
    {
      title: 'Frequently Asked Questions',
      desc: 'Clarifications on teams, certificates, prizes, and proposed finale arrangements.',
      icon: HelpCircle,
    },
  ];

  return (
    <section id="handbook" className="py-24 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            <span>OFFICIAL GUIDELINES &amp; HANDBOOK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            Everything You Need to Know Before You Build
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base">
            Access the official guidelines, registration process, technical instructions, development schedule, submission requirements and competition rules.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {handbookSections.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#091E42] border border-[#B9DDF5]/15 hover:border-[#00BFFF]/45 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#06152F] border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF] mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white font-display mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C6FF3D] flex-shrink-0" />
                  <span>{item.title}</span>
                </h3>
                <p className="text-xs text-[#B9DDF5]/80 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-[#091E42] border border-[#00BFFF]/35 shadow-electric-glow flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-mono text-[#00BFFF] uppercase font-bold">
              OFFICIAL PARTICIPANT HANDBOOK • {config.handbookLastUpdated}
            </span>
            <h3 className="text-xl font-bold text-white font-display">
              Download Participant Handbook
            </h3>
            <p className="text-xs sm:text-sm text-[#B9DDF5]/80">
              {hasPdfUrl
                ? 'Download the official PDF handbook with full rules and technical instructions.'
                : 'The official PDF handbook link is configurable by the organiser and will become active once published.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
            {hasPdfUrl ? (
              <a
                href={config.handbookPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-6 py-3.5 rounded-xl bg-[#C6FF3D] text-[#06152F] font-extrabold text-sm hover:bg-[#b5f524] transition-all shadow-neon flex items-center gap-2"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Participant Handbook</span>
              </a>
            ) : (
              <div className="flex flex-col items-center md:items-end gap-1.5">
                <button
                  disabled
                  className="px-6 py-3.5 rounded-xl bg-[#06152F] border border-[#FF4D00]/40 text-[#B9DDF5]/70 font-bold text-sm flex items-center gap-2 cursor-not-allowed"
                >
                  <AlertCircle className="w-4 h-4 text-[#FF4D00]" />
                  <span>Download Participant Handbook (Pending URL)</span>
                </button>
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="text-xs font-mono text-[#00BFFF] hover:underline cursor-pointer"
                >
                  Configure PDF URL in Organiser Settings
                </button>
              </div>
            )}

            <button
              onClick={onOpenTerms}
              className="px-5 py-3.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/25 text-white hover:border-[#00BFFF] text-sm font-semibold cursor-pointer"
            >
              Read Rules Summary
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
