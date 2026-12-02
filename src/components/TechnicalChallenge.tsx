import React, { useState } from 'react';
import { Code2, CheckCircle2 } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const TechnicalChallenge: React.FC = () => {
  const { config } = useHackathonConfig();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="challenge" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Code2 className="w-3.5 h-3.5" />
            <span>PARTICIPANT JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            Step-by-Step Hackathon Journey
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base">
            Follow the interactive 8-step progression from initial Unstop registration to competing for the {config.totalPrizePool} prize pool.
          </p>
        </div>

        {/* Interactive Progress Bar */}
        <div className="mb-8 hidden md:block">
          <div className="h-1.5 w-full bg-[#091E42] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00BFFF] to-[#C6FF3D] transition-all duration-300"
              style={{ width: `${((activeStep + 1) / config.challengeSteps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 8-Step Interactive Progress-Line Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {config.challengeSteps.map((step, idx) => {
            const isSelected = activeStep === idx;
            const isReached = idx <= activeStep;
            return (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#091E42] border-[#C6FF3D] shadow-neon -translate-y-1'
                    : isReached
                    ? 'bg-[#091E42]/80 border-[#00BFFF]/45'
                    : 'bg-[#040E21]/80 border-[#B9DDF5]/15 hover:border-[#00BFFF]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-2xl font-mono font-black ${
                        isSelected ? 'text-[#C6FF3D]' : 'text-[#00BFFF]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        isReached ? 'text-[#C6FF3D]' : 'text-[#B9DDF5]/25'
                      }`}
                    />
                  </div>
                  <h3 className="text-base font-bold text-white font-display mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#B9DDF5]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
