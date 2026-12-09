import React, { useState } from 'react';
import { X, Settings, RotateCcw, Plus, Trash2, Check, Globe, Calendar, Megaphone, FileText, Trophy } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';
import { AnnouncementCategory } from '../types';

const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = [
  'Registration Updates',
  'Actual Registration Invitations',
  'Starter Source Code Distribution',
  'Hackathon Commencement',
  'Submission Reminders',
  'Finalist Announcements',
  'Winner Announcements',
];

export const AdminSettingsModal: React.FC = () => {
  const { config, updateConfig, resetConfig, isAdminOpen, setIsAdminOpen } = useHackathonConfig();
  const [activeTab, setActiveTab] = useState<'links' | 'timeline' | 'announcements' | 'handbook' | 'prizes'>('links');
  const [savedNotice, setSavedNotice] = useState(false);

  const [newAnn, setNewAnn] = useState({
    title: '',
    category: 'Registration Updates' as AnnouncementCategory,
    date: '',
    summary: '',
    status: 'published' as 'published' | 'upcoming',
  });

  if (!isAdminOpen) return null;

  const triggerSaved = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.title.trim() || !newAnn.summary.trim()) return;
    updateConfig((prev) => ({
      ...prev,
      announcements: [
        {
          id: `ann-${Date.now()}`,
          title: newAnn.title.trim(),
          category: newAnn.category,
          date: newAnn.date.trim() || 'TBD',
          summary: newAnn.summary.trim(),
          status: newAnn.status,
        },
        ...prev.announcements,
      ],
    }));
    setNewAnn({
      title: '',
      category: 'Registration Updates',
      date: '',
      summary: '',
      status: 'published',
    });
    triggerSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040E21]/85 backdrop-blur-md">
      <div className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#091E42] border border-[#00BFFF]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#06152F] border-b border-[#B9DDF5]/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#00BFFF]/15 border border-[#00BFFF]/40 flex items-center justify-center text-[#00BFFF]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Organiser Content &amp; Link Settings
              </h3>
              <p className="text-xs text-[#B9DDF5]/70 font-mono">
                Changes save automatically to your browser &amp; update the live portal.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#C6FF3D]/15 text-[#C6FF3D] text-xs font-mono">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            <button
              onClick={resetConfig}
              className="px-3 py-1.5 rounded-lg bg-[#0D2754] hover:bg-[#14366E] text-[#B9DDF5] text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              title="Reset to default configuration"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2 rounded-lg text-[#B9DDF5] hover:text-white hover:bg-[#0D2754] cursor-pointer"
              aria-label="Close Settings"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 bg-[#06152F]/60 border-b border-[#B9DDF5]/10 flex flex-wrap gap-2">
          {[
            { id: 'links', label: 'Links & Contact', icon: Globe },
            { id: 'handbook', label: 'Handbook PDF', icon: FileText },
            { id: 'timeline', label: 'Timeline & Dates', icon: Calendar },
            { id: 'announcements', label: 'Announcements', icon: Megaphone },
            { id: 'prizes', label: 'Prizes', icon: Trophy },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C6FF3D] text-[#06152F] font-bold'
                    : 'bg-[#091E42] text-[#B9DDF5] hover:text-white border border-[#B9DDF5]/15'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'links' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'unstopEventUrl', label: 'Unstop Event Registration URL', placeholder: 'https://unstop.com/...' },
                { key: 'actualRegistrationUrl', label: 'Actual Registration URL (KonfHub)', placeholder: 'https://konfhub.com/...' },
                { key: 'googleFormUrl', label: 'Official Registration Form URL', placeholder: 'https://forms.gle/...' },
                { key: 'email', label: 'Official Email Address', placeholder: 'contact@example.com' },
                { key: 'websiteUrl', label: 'Official Website URL', placeholder: 'https://protonsolutions.vercel.app/' },
                { key: 'whatsappChannelUrl', label: 'WhatsApp Channel Link', placeholder: 'https://whatsapp.com/channel/...' },
                { key: 'linkedinUrl', label: 'LinkedIn Page URL', placeholder: 'https://linkedin.com/company/...' },
                { key: 'instagramUrl', label: 'Instagram Page URL', placeholder: 'https://instagram.com/...' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-mono text-[#B9DDF5] mb-1.5">{field.label}</label>
                  <input
                    type="text"
                    value={config.links[field.key as keyof typeof config.links] || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateConfig((prev) => ({
                        ...prev,
                        links: { ...prev.links, [field.key]: val },
                      }));
                      triggerSaved();
                    }}
                    placeholder={field.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'handbook' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#B9DDF5] mb-1.5">
                  Official Participant Handbook PDF URL
                </label>
                <input
                  type="url"
                  value={config.handbookPdfUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateConfig((prev) => ({ ...prev, handbookPdfUrl: val }));
                    triggerSaved();
                  }}
                  placeholder="https://.../Official-Participant-Handbook-2026.pdf"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                />
                <p className="text-xs text-[#B9DDF5]/60 mt-1.5">
                  Leave empty until the official PDF is hosted. No fake download links will be shown.
                </p>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#B9DDF5] mb-1.5">
                  Handbook Version / Updated Label
                </label>
                <input
                  type="text"
                  value={config.handbookLastUpdated}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateConfig((prev) => ({ ...prev, handbookLastUpdated: val }));
                    triggerSaved();
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#B9DDF5]/15">
                <div>
                  <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Initial Registration Deadline</label>
                  <input
                    type="text"
                    value={config.initialRegDeadline}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateConfig((prev) => ({ ...prev, initialRegDeadline: val }));
                      triggerSaved();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Proposed Grand Finale Date</label>
                  <input
                    type="text"
                    value={config.proposedFinaleDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateConfig((prev) => ({ ...prev, proposedFinaleDate: val }));
                      triggerSaved();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm"
                  />
                </div>
              </div>

              {config.timelineStages.map((stage, idx) => (
                <div key={stage.id} className="p-4 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#00BFFF] font-bold">
                      STAGE {stage.stageNumber}
                    </span>
                    <select
                      value={stage.status}
                      onChange={(e) => {
                        const status = e.target.value as typeof stage.status;
                        updateConfig((prev) => {
                          const next = [...prev.timelineStages];
                          next[idx] = { ...next[idx], status };
                          return { ...prev, timelineStages: next };
                        });
                        triggerSaved();
                      }}
                      className="px-2.5 py-1 rounded bg-[#091E42] border border-[#B9DDF5]/20 text-xs text-white"
                    >
                      <option value="active">Active</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="proposed">Proposed</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={stage.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateConfig((prev) => {
                          const next = [...prev.timelineStages];
                          next[idx] = { ...next[idx], title: val };
                          return { ...prev, timelineStages: next };
                        });
                        triggerSaved();
                      }}
                      className="px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/15 text-white text-sm"
                    />
                    <input
                      type="text"
                      value={stage.dateRange}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateConfig((prev) => {
                          const next = [...prev.timelineStages];
                          next[idx] = { ...next[idx], dateRange: val };
                          return { ...prev, timelineStages: next };
                        });
                        triggerSaved();
                      }}
                      className="px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/15 text-white text-sm font-mono"
                    />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-[#B9DDF5]/15 space-y-3">
                <h4 className="text-xs font-mono uppercase text-[#00BFFF] font-bold">
                  Three-Day Schedule Timings (Shown Only When Confirmed)
                </h4>
                {config.scheduleDays.map((day, idx) => (
                  <div key={day.dayNumber} className="p-3.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-white font-bold">
                        {day.dayNumber} &ndash; {day.date}
                      </span>
                      <label className="inline-flex items-center gap-2 text-xs text-[#B9DDF5] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={day.timingsConfirmed}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            updateConfig((prev) => {
                              const next = [...prev.scheduleDays];
                              next[idx] = { ...next[idx], timingsConfirmed: checked };
                              return { ...prev, scheduleDays: next };
                            });
                            triggerSaved();
                          }}
                          className="accent-[#C6FF3D]"
                        />
                        <span>Timings Confirmed</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={day.confirmedTiming || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateConfig((prev) => {
                          const next = [...prev.scheduleDays];
                          next[idx] = { ...next[idx], confirmedTiming: val };
                          return { ...prev, scheduleDays: next };
                        });
                        triggerSaved();
                      }}
                      placeholder="e.g. 10:00 AM – 6:00 PM IST"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#091E42] border border-[#B9DDF5]/15 text-white text-xs font-mono"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-6">
              <form onSubmit={handleAddAnnouncement} className="p-4 rounded-xl bg-[#06152F] border border-[#00BFFF]/30 space-y-3">
                <h4 className="text-xs font-mono uppercase text-[#00BFFF] font-bold">Publish New Announcement</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Announcement title"
                    value={newAnn.title}
                    onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                    className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Date (e.g. 15 Dec 2026)"
                    value={newAnn.date}
                    onChange={(e) => setNewAnn({ ...newAnn, date: e.target.value })}
                    className="px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={newAnn.category}
                    onChange={(e) => setNewAnn({ ...newAnn, category: e.target.value as AnnouncementCategory })}
                    className="px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm"
                  >
                    {ANNOUNCEMENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <select
                    value={newAnn.status}
                    onChange={(e) => setNewAnn({ ...newAnn, status: e.target.value as 'published' | 'upcoming' })}
                    className="px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Announcement details..."
                  value={newAnn.summary}
                  onChange={(e) => setNewAnn({ ...newAnn, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#C6FF3D] text-[#06152F] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Announcement
                </button>
              </form>

              <div className="space-y-2.5">
                {config.announcements.map((ann) => (
                  <div key={ann.id} className="p-3.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00BFFF]/15 text-[#00BFFF]">
                          {ann.category}
                        </span>
                        <span className="text-[11px] font-mono text-[#B9DDF5]/70">{ann.date}</span>
                      </div>
                      <p className="text-sm font-bold text-white">{ann.title}</p>
                      <p className="text-xs text-[#B9DDF5]/75 mt-0.5">{ann.summary}</p>
                    </div>
                    <button
                      onClick={() => {
                        updateConfig((prev) => ({
                          ...prev,
                          announcements: prev.announcements.filter((a) => a.id !== ann.id),
                        }));
                        triggerSaved();
                      }}
                      className="p-2 rounded-lg text-[#FF4D00] hover:bg-[#FF4D00]/15 cursor-pointer"
                      aria-label="Delete announcement"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'prizes' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Total Prize Pool Display</label>
                <input
                  type="text"
                  value={config.totalPrizePool}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateConfig((prev) => ({ ...prev, totalPrizePool: val }));
                    triggerSaved();
                  }}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm font-mono"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {config.prizes.map((prize, idx) => (
                  <div key={prize.rank} className="p-3.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 space-y-2">
                    <span className="text-xs font-mono text-[#00BFFF] font-bold">{prize.place}</span>
                    <input
                      type="text"
                      value={prize.amount}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateConfig((prev) => {
                          const next = [...prev.prizes];
                          next[idx] = { ...next[idx], amount: val };
                          return { ...prev, prizes: next };
                        });
                        triggerSaved();
                      }}
                      className="w-full px-3 py-1.5 rounded bg-[#091E42] border border-[#B9DDF5]/20 text-white text-sm font-mono"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
