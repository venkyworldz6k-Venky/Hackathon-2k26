import React, { useState } from 'react';
import { Megaphone, Pin, Settings2 } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const Announcements: React.FC = () => {
  const { config, setIsAdminOpen } = useHackathonConfig();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Registration Updates',
    'Actual Registration Invitations',
    'Starter Source Code Distribution',
    'Hackathon Commencement',
    'Submission Reminders',
    'Finalist Announcements',
    'Winner Announcements',
  ];

  const filtered = config.announcements.filter(
    (ann) => selectedCategory === 'All' || ann.category === selectedCategory
  );

  const isOddCount = filtered.length > 1 && filtered.length % 2 === 1;

  return (
    <section id="announcements" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header matching site-wide section alignment */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#FF4D00]/40 text-[#FF4D00] text-xs font-mono font-bold mb-4 tracking-wider uppercase">
            <Megaphone className="w-3.5 h-3.5" />
            <span>OFFICIAL ANNOUNCEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            Updates &amp; Notices
          </h2>
          <p className="text-sm sm:text-base text-[#B9DDF5]/85 leading-relaxed mb-6">
            All important announcements, registration updates, technical instructions, submission details and results will be shared through official communication channels. Stay connected with Proton Solutions to receive the latest updates.
          </p>
          <button
            onClick={() => setIsAdminOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] hover:border-[#00BFFF] text-xs font-mono font-semibold cursor-pointer transition-colors"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Manage Announcements</span>
          </button>
        </div>

        {/* Centered Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#C6FF3D] text-[#06152F] font-bold shadow-neon'
                  : 'bg-[#091E42] text-[#B9DDF5]/80 hover:text-white border border-[#B9DDF5]/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Balanced Announcements Grid */}
        {filtered.length === 0 ? (
          <div className="max-w-xl mx-auto p-8 rounded-2xl bg-[#091E42]/60 border border-[#B9DDF5]/15 text-center text-sm text-[#B9DDF5]/75">
            No announcements in this category yet.
          </div>
        ) : (
          <div className={`grid grid-cols-1 ${filtered.length === 1 ? 'max-w-2xl mx-auto' : 'md:grid-cols-2'} gap-5 items-stretch`}>
            {filtered.map((ann, idx) => {
              const spanFull = isOddCount && idx === 0;
              return (
                <div
                  key={ann.id}
                  className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                    spanFull ? 'md:col-span-2' : ''
                  } ${
                    ann.status === 'published'
                      ? 'bg-[#091E42] border-[#00BFFF]/45 shadow-electric-glow'
                      : 'bg-[#040E21]/80 border-[#B9DDF5]/15'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#06152F] border border-[#00BFFF]/30 text-[#00BFFF] font-semibold">
                        {ann.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {ann.isPinned && <Pin className="w-3.5 h-3.5 text-[#FF4D00]" />}
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                            ann.status === 'published'
                              ? 'bg-[#C6FF3D]/15 text-[#C6FF3D]'
                              : 'bg-[#B9DDF5]/10 text-[#B9DDF5]/70'
                          }`}
                        >
                          {ann.status === 'published' ? 'Live' : 'Scheduled'}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white font-display mb-1.5">{ann.title}</h3>
                    <p className="text-xs font-mono text-[#FF4D00] mb-3">{ann.date}</p>
                    <p className="text-xs sm:text-sm text-[#B9DDF5]/85 leading-relaxed">{ann.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
