import React from 'react';
import {
  Bot,
  Zap,
  Terminal,
  Globe,
  Trophy,
  Award,
  GraduationCap,
  Code2,
  Cpu,
  Brain,
  FlaskConical,
  Lightbulb,
  Users,
} from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const Highlights: React.FC = () => {
  const { config } = useHackathonConfig();

  const benefits = [
    {
      icon: <Bot className="w-6 h-6 text-[#00BFFF]" />,
      title: 'Real-World AI Agent Engineering',
      description: 'Work on an actual starter AI Agent codebase—analyse its architecture, fix bottlenecks, and build production-grade enhancements.',
    },
    {
      icon: <Zap className="w-6 h-6 text-[#C6FF3D]" />,
      title: 'Intelligent Automation',
      description: 'Implement autonomous workflows, smart tool orchestration, and enhanced reasoning capabilities.',
    },
    {
      icon: <Globe className="w-6 h-6 text-[#00BFFF]" />,
      title: '100% Online Three-Day Sprint',
      description: 'Participate remotely from anywhere across 21–23 December 2026, solo or with a team.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-[#FFD700]" />,
      title: `${config.totalPrizePool} Prize Pool`,
      description: 'Compete for ₹10,000 (1st), ₹8,000 (2nd), and ₹6,000 (3rd) cash prizes.',
    },
    {
      icon: <Award className="w-6 h-6 text-[#C6FF3D]" />,
      title: 'Official Certificates',
      description: 'Earn winner and participation certificates from Proton Solutions for verified valid submissions.',
    },
    {
      icon: <Terminal className="w-6 h-6 text-[#FF4D00]" />,
      title: 'Portfolio & Technical Recognition',
      description: 'Showcase your engineering, architecture analysis, and technical documentation skills.',
    },
  ];

  const eligibilityCategories = [
    { label: 'College and university students', icon: GraduationCap },
    { label: 'Software developers', icon: Code2 },
    { label: 'Programmers', icon: Terminal },
    { label: 'AI enthusiasts', icon: Bot },
    { label: 'Machine Learning enthusiasts', icon: Brain },
    { label: 'Researchers', icon: FlaskConical },
    { label: 'Technology innovators', icon: Lightbulb },
  ];

  return (
    <section id="eligibility" className="py-20 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Participation Benefits */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>PARTICIPATION BENEFITS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight mb-3">
            Why Participate?
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base max-w-xl mx-auto">
            Sharpen your AI engineering craft by transforming a starter agent into an intelligent, high-impact system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#091E42] border border-[#B9DDF5]/15 hover:border-[#00BFFF]/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#06152F] border border-[#00BFFF]/25 flex items-center justify-center mb-4 group-hover:border-[#00BFFF] transition-colors">
                {b.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-1.5 font-display">{b.title}</h3>
              <p className="text-xs text-[#B9DDF5]/80 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>

        {/* Participant Eligibility */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#091E42] border border-[#00BFFF]/30 shadow-electric-glow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#B9DDF5]/15">
            <div>
              <span className="text-xs font-mono text-[#00BFFF] font-bold uppercase tracking-wider block">
                PARTICIPANT ELIGIBILITY
              </span>
              <h3 className="text-2xl font-bold text-white font-display">Who Can Participate?</h3>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C6FF3D]/15 border border-[#C6FF3D]/40 text-[#C6FF3D] text-xs font-mono font-bold">
              <Users className="w-4 h-4" />
              <span>Individual &amp; Team Participation Welcome</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {eligibilityCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 flex items-center gap-3 hover:border-[#00BFFF]/45 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#091E42] border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF] flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-white">{cat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
