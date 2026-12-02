import React, { useState } from 'react';
import {
  UserPlus,
  MailCheck,
  Code2,
  ClipboardCheck,
  Trophy,
  Calendar,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const ImportantDates: React.FC = () => {
  const { config } = useHackathonConfig();
  const [activeStage, setActiveStage] = useState<number>(0);

  const stageIcons = [UserPlus, MailCheck, Code2, ClipboardCheck, Trophy];

  const getBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-[#C6FF3D]/15 text-[#C6FF3D] border-[#C6FF3D]/45';
      case 'proposed':
        return 'bg-[#FF4D00]/15 text-[#FF4D00] border-[#FF4D00]/45';
      case 'completed':
        return 'bg-[#00BFFF]/15 text-[#00BFFF] border-[#00BFFF]/45';
      default:
        return 'bg-[#06152F] text-[#B9DDF5] border-[#B9DDF5]/25';
    }
  };

  return (
    <section id="timeline" className="py-24 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Calendar className="w-3.5 h-3.5" />
            <span>REGISTRATION &amp; EVENT TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight mb-4">
            Five Stages to the Finale
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base">
            From initial Unstop registration to the proposed grand finale &mdash; every milestone at a glance.
          </p>
        </div>

        {/* DESKTOP: Horizontal Timeline with Connecting Line */}
        <div className="hidden lg:block relative mb-10">
          {/* Connecting Line */}
          <div className="absolute top-8 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#C6FF3D]/60 via-[#00BFFF]/60 to-[#FF4D00]/60 pointer-events-none" />

          <div className="grid grid-cols-5 gap-4 relative items-stretch">
            {config.timelineStages.map((stage, idx) => {
              const Icon = stageIcons[idx] || Calendar;
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(idx)}
                  className="text-left group cursor-pointer focus:outline-none flex flex-col h-full"
                >
                  {/* Node Circle */}
                  <div className="flex justify-center mb-5 flex-shrink-0">
                    <div
                      className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 relative z-10 ${
                        isSelected
                          ? 'bg-[#091E42] border-[#C6FF3D] text-[#C6FF3D] shadow-neon scale-105'
                          : 'bg-[#06152F] border-[#00BFFF]/45 text-[#00BFFF] group-hover:border-[#00BFFF]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#040E21] border border-[#00BFFF] text-[10px] font-mono font-bold text-white flex items-center justify-center">
                        {stage.stageNumber}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`p-5 rounded-2xl border transition-all duration-300 flex-1 w-full flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#091E42] border-[#00BFFF] shadow-electric-glow'
                        : 'bg-[#06152F]/85 border-[#B9DDF5]/15 group-hover:border-[#00BFFF]/45'
                    }`}
                  >
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border mb-2.5 ${getBadgeClass(stage.status)}`}>
                        {stage.badge}
                      </span>
                      <p className="text-xs font-mono font-bold text-[#00BFFF] mb-1.5">
                        {stage.dateRange}
                      </p>
                      <h3 className="text-sm font-bold text-white font-display mb-2 leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#B9DDF5]/80 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET: Vertical Timeline with Connecting Line */}
        <div className="lg:hidden relative pl-8 space-y-6 mb-10">
          <div className="absolute left-3.5 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#C6FF3D]/70 via-[#00BFFF]/70 to-[#FF4D00]/70" />

          {config.timelineStages.map((stage, idx) => {
            const Icon = stageIcons[idx] || Calendar;
            return (
              <div key={stage.id} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-8 top-5 w-7 h-7 rounded-full bg-[#091E42] border-2 border-[#00BFFF] flex items-center justify-center text-[10px] font-mono font-bold text-white">
                  {stage.stageNumber}
                </div>

                <div className="p-5 rounded-2xl bg-[#091E42] border border-[#B9DDF5]/15">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00BFFF]">
                      <Icon className="w-3.5 h-3.5" />
                      {stage.dateRange}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getBadgeClass(stage.status)}`}>
                      {stage.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white font-display mb-1.5">
                    Stage {Number(stage.stageNumber)} &ndash; {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B9DDF5]/85 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Venue & Evaluation Mode Notice */}
        <div className="max-w-4xl mx-auto p-4 sm:p-5 rounded-2xl bg-[#091E42] border border-[#FF4D00]/35 flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs sm:text-sm text-[#B9DDF5]">
          <div className="flex items-center gap-2 text-[#FF4D00] font-mono font-bold flex-shrink-0">
            <MapPin className="w-4 h-4" />
            <span>FINALE NOTE:</span>
          </div>
          <p>
            Final evaluation may be conducted <strong className="text-white">online or offline</strong> depending on event arrangements. The grand finale is planned at <strong className="text-white">IIT Gandhinagar, Gujarat</strong>, subject to venue approval and confirmation.
          </p>
        </div>
      </div>
    </section>
  );
};
