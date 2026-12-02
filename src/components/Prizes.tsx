import React from 'react';
import { Trophy, Medal, Award, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const Prizes: React.FC = () => {
  const { config } = useHackathonConfig();
  const first = config.prizes.find((p) => p.rank === 1) || config.prizes[0];
  const second = config.prizes.find((p) => p.rank === 2) || config.prizes[1];
  const third = config.prizes.find((p) => p.rank === 3) || config.prizes[2];

  return (
    <section id="prizes" className="py-24 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00BFFF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#091E42] border border-[#FFD700]/40 text-[#FFD700] text-xs font-mono font-bold mb-4">
            <Trophy className="w-3.5 h-3.5 animate-pulse" />
            <span>OFFICIAL PRIZE DISTRIBUTION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight mb-4">
            {config.totalPrizePool} TOTAL PRIZE POOL
          </h2>
          <p className="text-[#B9DDF5] text-base sm:text-lg">
            Top-performing builders are rewarded for technical implementation, functionality, innovation, code quality, and overall performance.
          </p>
        </div>

        {/* 3 Prize Cards: Silver, Gold (Prominent), Bronze */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-14">
          {/* 2nd Place (Silver) */}
          {second && (
            <div className="order-2 md:order-1 rounded-2xl glass-navy border border-[#D1D5DB]/40 p-8 flex flex-col justify-between hover:border-[#D1D5DB] transition-all duration-300 hover:-translate-y-1.5 shadow-silver-glow relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#040E21] border border-[#D1D5DB] text-[#D1D5DB] text-xs font-mono font-bold tracking-wider">
                {second.badge}
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-[#D1D5DB]/15 border border-[#D1D5DB]/40 flex items-center justify-center mx-auto mt-2 mb-5">
                  <Medal className="w-8 h-8 text-[#D1D5DB]" />
                </div>
                <h3 className="text-center text-xl font-bold text-white mb-1 font-display">{second.place}</h3>
                <p className="text-center text-xs text-[#B9DDF5]/70 font-mono mb-4">{second.title}</p>
                <div className="text-center mb-6">
                  <span className="text-4xl sm:text-5xl font-mono font-extrabold text-[#D1D5DB]">
                    {second.amount}
                  </span>
                </div>
                <div className="space-y-3 pt-6 border-t border-[#B9DDF5]/15 text-xs sm:text-sm text-[#B9DDF5]">
                  {second.perks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D1D5DB] flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 1st Place (Gold - Visually Prominent) */}
          {first && (
            <div className="order-1 md:order-2 rounded-3xl bg-gradient-to-b from-[#0D2754] to-[#06152F] border-2 border-[#FFD700] p-8 sm:p-10 flex flex-col justify-between shadow-gold-glow transition-all duration-300 md:-translate-y-4 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-[#FFD700] text-[#06152F] text-xs font-mono font-extrabold tracking-wider shadow-md flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{first.badge} • GRAND WINNER</span>
              </div>
              <div>
                <div className="w-20 h-20 rounded-2xl bg-[#FFD700]/20 border border-[#FFD700] flex items-center justify-center mx-auto mt-2 mb-5 animate-float">
                  <Trophy className="w-10 h-10 text-[#FFD700]" />
                </div>
                <h3 className="text-center text-2xl font-black text-white mb-1 font-display">{first.place}</h3>
                <p className="text-center text-xs text-[#FFD700] font-mono font-bold mb-4">{first.title}</p>
                <div className="text-center mb-6">
                  <span className="text-5xl sm:text-6xl font-mono font-black text-[#FFD700]">
                    {first.amount}
                  </span>
                </div>
                <div className="space-y-3.5 pt-6 border-t border-[#FFD700]/30 text-xs sm:text-sm text-white">
                  {first.perks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3rd Place (Bronze) */}
          {third && (
            <div className="order-3 rounded-2xl glass-navy border border-[#CD7F32]/45 p-8 flex flex-col justify-between hover:border-[#CD7F32] transition-all duration-300 hover:-translate-y-1.5 shadow-bronze-glow relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#040E21] border border-[#CD7F32] text-[#CD7F32] text-xs font-mono font-bold tracking-wider">
                {third.badge}
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-[#CD7F32]/15 border border-[#CD7F32]/40 flex items-center justify-center mx-auto mt-2 mb-5">
                  <Award className="w-8 h-8 text-[#CD7F32]" />
                </div>
                <h3 className="text-center text-xl font-bold text-white mb-1 font-display">{third.place}</h3>
                <p className="text-center text-xs text-[#B9DDF5]/70 font-mono mb-4">{third.title}</p>
                <div className="text-center mb-6">
                  <span className="text-4xl sm:text-5xl font-mono font-extrabold text-[#CD7F32]">
                    {third.amount}
                  </span>
                </div>
                <div className="space-y-3 pt-6 border-t border-[#B9DDF5]/15 text-xs sm:text-sm text-[#B9DDF5]">
                  {third.perks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#CD7F32] flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Participation Certificate Section */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#091E42] border border-[#C6FF3D]/35 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#C6FF3D]/15 border border-[#C6FF3D]/40 flex items-center justify-center text-[#C6FF3D] flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white font-display">
                Participation Certificates
              </h4>
              <p className="text-xs sm:text-sm text-[#B9DDF5]/85">
                All confirmed participants who successfully complete the hackathon requirements and submit a valid enhanced AI Agent receive an official certificate from {config.companyName}.
              </p>
            </div>
          </div>
          <a
            href="#register"
            className="px-5 py-2.5 rounded-xl bg-[#C6FF3D] text-[#06152F] font-extrabold text-xs hover:bg-[#b5f524] transition-colors whitespace-nowrap"
          >
            Register Now
          </a>
        </div>
      </div>
    </section>
  );
};
