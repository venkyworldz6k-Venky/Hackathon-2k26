import React from 'react';
import { Flag, Calendar, MapPin, AlertTriangle, Users } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const GrandFinale: React.FC = () => {
  const { config } = useHackathonConfig();

  return (
    <section id="grand-finale" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden bg-circuit-pattern">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#FF4D00]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#FF4D00]/45 text-[#FF4D00] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Flag className="w-3.5 h-3.5" />
            <span>FINAL EVALUATION &amp; GRAND FINALE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight mb-4">
            The Final Stage. The Winning Moment.
          </h2>
          <p className="text-[#B9DDF5] text-sm sm:text-base leading-relaxed">
            Shortlisted participants from Stage 4 Project Evaluation will present their enhanced AI Agent solutions to the judging panel. Final evaluation may be conducted <strong className="text-white">online or offline</strong> depending on event arrangements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-7 rounded-2xl glass-navy border border-[#00BFFF]/35 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00BFFF]/15 border border-[#00BFFF]/40 flex items-center justify-center text-[#00BFFF] flex-shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#00BFFF] uppercase font-bold block mb-1">
                PROPOSED DATE
              </span>
              <h3 className="text-xl font-bold text-white font-display">
                {config.proposedFinaleDate}
              </h3>
              <p className="text-xs text-[#B9DDF5]/80 mt-1.5">
                Subject to final scheduling confirmation by {config.companyName}.
              </p>
            </div>
          </div>

          <div className="p-7 rounded-2xl glass-navy border border-[#FF4D00]/40 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FF4D00]/15 border border-[#FF4D00]/40 flex items-center justify-center text-[#FF4D00] flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#FF4D00] uppercase font-bold block mb-1">
                PROPOSED VENUE
              </span>
              <h3 className="text-xl font-bold text-white font-display">
                IIT Gandhinagar, Gujarat &ndash; Proposed Venue
              </h3>
              <p className="text-xs text-[#B9DDF5]/80 mt-1.5">
                Venue confirmation and approval are currently pending.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#040E21] border border-[#FF4D00]/35 flex items-start gap-3 text-xs sm:text-sm text-[#B9DDF5]">
          <AlertTriangle className="w-5 h-5 text-[#FF4D00] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white mb-1">Venue &amp; Format Notice</p>
            <p className="text-[#B9DDF5]/85 leading-relaxed">
              IIT Gandhinagar is a proposed venue only and is <strong className="text-white">not yet confirmed</strong> as a host or partner. Depending on venue approval and event arrangements, the final evaluation may take place either online or offline.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-mono text-[#B9DDF5]/70">
          <Users className="w-4 h-4 text-[#00BFFF]" />
          <span>Shortlisted finalists will be notified directly via official email.</span>
        </div>
      </div>
    </section>
  );
};
