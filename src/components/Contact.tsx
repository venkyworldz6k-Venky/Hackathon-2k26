import React, { useState } from 'react';
import { Mail, Globe, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const Contact: React.FC = () => {
  const { config } = useHackathonConfig();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>OFFICIAL SUPPORT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            Contact {config.companyName}
          </h2>
          <p className="text-[#B9DDF5] text-base sm:text-lg">
            Have questions about registration, starter source code, or rules? Reach out to the organising team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            {config.links.email && (
              <div className="p-6 rounded-2xl glass-navy border border-[#00BFFF]/25 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00BFFF]/15 border border-[#00BFFF]/35 flex items-center justify-center text-[#00BFFF] flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#B9DDF5]/70 uppercase">Official Email</span>
                  <a
                    href={`mailto:${config.links.email}`}
                    className="block text-base font-bold text-white hover:text-[#00BFFF] transition-colors mt-0.5 break-all"
                  >
                    {config.links.email}
                  </a>
                </div>
              </div>
            )}

            {config.links.websiteUrl && (
              <div className="p-6 rounded-2xl glass-navy border border-[#B9DDF5]/15 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#06152F] border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF] flex-shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#B9DDF5]/70 uppercase">Official Website</span>
                  <a
                    href={config.links.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-bold text-white hover:text-[#00BFFF] transition-colors mt-0.5"
                  >
                    Visit Our Official Website
                  </a>
                </div>
              </div>
            )}

            {config.links.whatsappChannelUrl && (
              <div className="p-6 rounded-2xl glass-navy border border-[#C6FF3D]/25 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C6FF3D]/15 border border-[#C6FF3D]/35 flex items-center justify-center text-[#C6FF3D] flex-shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#C6FF3D] uppercase">Official WhatsApp Channel</span>
                  <a
                    href={config.links.whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-bold text-white hover:text-[#C6FF3D] transition-colors mt-0.5"
                  >
                    Join WhatsApp Updates Channel
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-8 rounded-3xl glass-navy border border-[#00BFFF]/30 shadow-xl">
            <h3 className="text-2xl font-bold text-white font-display mb-2">
              Send a Message
            </h3>
            <p className="text-xs text-[#B9DDF5]/75 mb-6">
              Submit your inquiry and our organising team will respond via email.
            </p>

            {submitted ? (
              <div className="p-8 text-center rounded-2xl bg-[#06152F] border border-[#C6FF3D] text-[#C6FF3D] space-y-3">
                <CheckCircle2 className="w-12 h-12 mx-auto" />
                <h4 className="text-lg font-bold text-white">Message Recorded</h4>
                <p className="text-xs text-[#B9DDF5]">
                  Thank you for reaching out. For urgent queries, email us directly at {config.links.email || 'our official email'}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Registration / Technical Challenge / Other"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B9DDF5] mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your question here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06152F] border border-[#B9DDF5]/20 text-white text-sm focus:border-[#00BFFF] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#C6FF3D] text-[#06152F] font-extrabold text-sm hover:bg-[#b5f524] transition-all shadow-neon flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
