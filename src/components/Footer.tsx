import React from 'react';
import { Terminal, ArrowUp, Mail, Globe, Settings, ExternalLink } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  onNavigateToRegister: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTerms,
  onOpenPrivacy,
  onNavigateToRegister,
}) => {
  const { config, setIsAdminOpen } = useHackathonConfig();
  const { links } = config;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'Unstop Registration', url: links.unstopEventUrl },
    { label: 'Actual Registration (KonfHub)', url: links.actualRegistrationUrl },
    { label: 'Official Registration Form', url: links.googleFormUrl },
    { label: 'WhatsApp Channel', url: links.whatsappChannelUrl },
    { label: 'LinkedIn', url: links.linkedinUrl },
    { label: 'Instagram', url: links.instagramUrl },
  ];

  return (
    <footer className="bg-[#040E21] text-white border-t border-[#B9DDF5]/15 pt-16 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#B9DDF5]/10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#091E42] border border-[#00BFFF]/50 flex items-center justify-center text-[#00BFFF]">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white font-display block leading-tight">
                  {config.companyName}
                </span>
                <span className="text-xs font-mono text-[#00BFFF] font-bold tracking-wider uppercase">
                  {config.companyTagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#B9DDF5]/85 max-w-md leading-relaxed">
              {config.eventName} &mdash; {config.eventTagline}
            </p>

            <div className="text-xs font-mono text-[#B9DDF5]/75 space-y-1">
              <p>
                Total Prize Pool: <span className="text-[#FFD700] font-bold">{config.totalPrizePool}</span>
              </p>
              <p>
                Initial Registration Deadline: <span className="text-[#C6FF3D] font-bold">{config.initialRegDeadline}</span>
              </p>
            </div>
          </div>

          {/* Navigation Links: Home, About, Hackathon, Guidelines, FAQs, Contact */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#00BFFF] font-bold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#B9DDF5]/85">
              <li><a href="#home" className="hover:text-[#00BFFF] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#00BFFF] transition-colors">About</a></li>
              <li><a href="#schedule" className="hover:text-[#00BFFF] transition-colors">Hackathon</a></li>
              <li><a href="#handbook" className="hover:text-[#00BFFF] transition-colors">Guidelines</a></li>
              <li><a href="#faqs" className="hover:text-[#00BFFF] transition-colors">FAQs</a></li>
              <li><a href="#contact" className="hover:text-[#00BFFF] transition-colors">Contact</a></li>
              <li>
                <button onClick={onNavigateToRegister} className="hover:text-[#C6FF3D] transition-colors cursor-pointer">
                  Register
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact & Social Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#C6FF3D] font-bold mb-4">
              Connect &amp; Contact
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#B9DDF5]/85">
              {links.email && (
                <li>
                  <a
                    href={`mailto:${links.email}`}
                    className="hover:text-[#00BFFF] transition-colors flex items-center gap-2 break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#00BFFF] flex-shrink-0" />
                    <span>{links.email}</span>
                  </a>
                </li>
              )}

              {links.websiteUrl && (
                <li>
                  <a
                    href={links.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#00BFFF] transition-colors flex items-center gap-2"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#00BFFF] flex-shrink-0" />
                    <span>Official Website</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
              )}

              {socialItems.map((item) =>
                item.url && item.url !== '#' ? (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#00BFFF] transition-colors flex items-center gap-2"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#00BFFF] flex-shrink-0" />
                      <span>{item.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                ) : (
                  <li key={item.label} className="text-xs text-[#B9DDF5]/45 font-mono">
                    {item.label}: Not yet configured
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9DDF5]/65">
          <p>
            &copy; 2026 {config.companyName}. {config.companyTagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button onClick={onOpenTerms} className="hover:text-white transition-colors cursor-pointer">
              Rules &amp; Guidelines
            </button>
            <button onClick={onOpenPrivacy} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#00BFFF] hover:text-[#C6FF3D] transition-colors font-mono cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Organiser Settings</span>
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[#091E42] border border-[#B9DDF5]/20 hover:border-[#00BFFF] text-[#00BFFF] cursor-pointer"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
