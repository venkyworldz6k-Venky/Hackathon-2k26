import React from 'react';
import { Calendar, Clock, CheckCircle2, Info } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

const DayIllustration: React.FC<{ dayIndex: number }> = ({ dayIndex }) => {
  if (dayIndex === 0) {
    // Day 01: Code & Architecture Scan
    return (
      <svg viewBox="0 0 240 90" className="w-full h-20 mb-4" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="224" height="74" rx="10" fill="#040E21" stroke="#00BFFF" strokeOpacity="0.35" />
        <path d="M24 28 H96 M24 44 H136 M24 60 H84" stroke="#00BFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="182" cy="45" r="20" stroke="#C6FF3D" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="182" cy="45" r="7" fill="#00BFFF" />
        <path d="M196 59 L212 73" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (dayIndex === 1) {
    // Day 02: Multi-Module Integration & Enhancement
    return (
      <svg viewBox="0 0 240 90" className="w-full h-20 mb-4" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="224" height="74" rx="10" fill="#040E21" stroke="#C6FF3D" strokeOpacity="0.35" />
        <rect x="26" y="28" width="42" height="34" rx="6" fill="#091E42" stroke="#00BFFF" strokeWidth="1.8" />
        <rect x="99" y="22" width="42" height="46" rx="6" fill="#091E42" stroke="#C6FF3D" strokeWidth="2" />
        <rect x="172" y="28" width="42" height="34" rx="6" fill="#091E42" stroke="#FF4D00" strokeWidth="1.8" />
        <path d="M68 45 H99 M141 45 H172" stroke="#00BFFF" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="120" cy="45" r="6" fill="#C6FF3D" />
      </svg>
    );
  }
  // Day 03: Performance Optimization & Final Submission
  return (
    <svg viewBox="0 0 240 90" className="w-full h-20 mb-4" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="224" height="74" rx="10" fill="#040E21" stroke="#FF4D00" strokeOpacity="0.35" />
      <path d="M28 64 L70 46 L112 54 L154 28 L196 22" stroke="#C6FF3D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="70" cy="46" r="4" fill="#00BFFF" />
      <circle cx="112" cy="54" r="4" fill="#00BFFF" />
      <circle cx="154" cy="28" r="4" fill="#FF4D00" />
      <circle cx="196" cy="22" r="6" fill="#C6FF3D" />
    </svg>
  );
};

export const Schedule: React.FC = () => {
  const { config } = useHackathonConfig();

  return (
    <section id="schedule" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Calendar className="w-3.5 h-3.5" />
            <span>THREE-DAY HACKATHON EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            21 &ndash; 23 December 2026
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base">
            A structured day-by-day progression from understanding the starter codebase to submitting your enhanced AI Agent.
          </p>
        </div>

        {/* Three Large Day Cards with Visual Illustrations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {config.scheduleDays.map((day, idx) => (
            <div
              key={day.dayNumber}
              className="p-7 rounded-3xl bg-[#091E42] border border-[#00BFFF]/25 hover:border-[#00BFFF] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-lg"
            >
              <div>
                <DayIllustration dayIndex={idx} />

                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-lg bg-[#00BFFF]/15 border border-[#00BFFF]/40 text-[#00BFFF] text-xs font-mono font-bold">
                    {day.dayNumber}
                  </span>
                  <span className="text-xs font-mono text-[#B9DDF5] font-semibold">{day.date}</span>
                </div>

                <h3 className="text-xl font-black text-white font-display mb-1">
                  {day.dayNumber} &ndash; {day.title}
                </h3>
                <p className="text-xs font-mono text-[#C6FF3D] mb-5">{day.focus}</p>

                <ul className="space-y-3 pt-4 border-t border-[#B9DDF5]/15">
                  {day.activities.map((act, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-sm text-[#B9DDF5]">
                      <CheckCircle2 className="w-4 h-4 text-[#00BFFF] flex-shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B9DDF5]/10 flex items-center gap-2 text-xs font-mono">
                <Clock className="w-3.5 h-3.5 text-[#FF4D00] flex-shrink-0" />
                {day.timingsConfirmed && day.confirmedTiming ? (
                  <span className="text-white">{day.confirmedTiming}</span>
                ) : (
                  <span className="text-[#B9DDF5]/65">
                    Timings: Displayed once confirmed by organiser
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto p-4 rounded-xl bg-[#040E21] border border-[#B9DDF5]/15 flex items-center justify-center gap-2.5 text-xs text-[#B9DDF5]/80 text-center">
          <Info className="w-4 h-4 text-[#00BFFF] flex-shrink-0" />
          <span>
            Detailed daily session timings will be published here once confirmed by {config.companyName}.
          </span>
        </div>
      </div>
    </section>
  );
};
