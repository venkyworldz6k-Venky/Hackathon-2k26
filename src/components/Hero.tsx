import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Trophy,
  Sparkles,
  Calendar,
  Users,
  Cpu,
  ExternalLink,
} from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

interface HeroProps {
  onRegisterClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRegisterClick, onExploreClick }) => {
  const { config } = useHackathonConfig();
  const hasUnstopUrl = Boolean(config.links.unstopEventUrl && config.links.unstopEventUrl !== '#');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    label: `INITIAL REGISTRATION DEADLINE: ${config.initialRegDeadline.toUpperCase()}`,
  });

  useEffect(() => {
    const initialDeadline = new Date('2026-12-14T23:59:59+05:30').getTime();
    const hackathonStart = new Date('2026-12-21T00:00:00+05:30').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      let target = initialDeadline;
      let label = `INITIAL REGISTRATION DEADLINE: ${config.initialRegDeadline.toUpperCase()}`;

      if (now > initialDeadline && now < hackathonStart) {
        target = hackathonStart;
        label = 'THREE-DAY HACKATHON STARTS: 21 DECEMBER 2026';
      }

      const distance = target - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
          label,
        });
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          label: 'THREE-DAY HACKATHON: 21 – 23 DECEMBER 2026',
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [config.initialRegDeadline]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-radial-gradient bg-ai-grid"
    >
      {/* Ambient Dark Navy + Electric Blue + Orange Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[400px] bg-[#00BFFF]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-12 left-8 w-80 h-80 bg-[#00BFFF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-28 right-8 w-72 h-72 bg-[#FF4D00]/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Left Visual: Futuristic AI Processor SVG */}
      <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 w-56 h-56 items-center justify-center pointer-events-none opacity-85 animate-float">
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_0_24px_rgba(0,191,255,0.35)]" fill="none">
          {/* Circuit traces */}
          <path d="M110 10 V45 M110 175 V210 M10 110 H45 M175 110 H210" stroke="#00BFFF" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M40 40 L68 68 M180 40 L152 68 M40 180 L68 152 M180 180 L152 152" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
          {/* Outer chip frame */}
          <rect x="48" y="48" width="124" height="124" rx="18" fill="#091E42" fillOpacity="0.85" stroke="#00BFFF" strokeWidth="2" />
          <rect x="64" y="64" width="92" height="92" rx="12" fill="#06152F" stroke="#B9DDF5" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Core processor */}
          <rect x="84" y="84" width="52" height="52" rx="8" fill="#00BFFF" fillOpacity="0.15" stroke="#C6FF3D" strokeWidth="2" />
          <circle cx="110" cy="110" r="10" fill="#C6FF3D" />
          {/* Terminal nodes */}
          <circle cx="110" cy="10" r="4" fill="#FF4D00" />
          <circle cx="110" cy="210" r="4" fill="#00BFFF" />
          <circle cx="10" cy="110" r="4" fill="#00BFFF" />
          <circle cx="210" cy="110" r="4" fill="#C6FF3D" />
        </svg>
      </div>

      {/* Right Visual: Abstract Neural-Network Connected Agent SVG */}
      <div className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 w-56 h-56 items-center justify-center pointer-events-none opacity-85 animate-float [animation-delay:2s]">
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_0_24px_rgba(0,191,255,0.35)]" fill="none">
          {/* Outer orbital ring */}
          <circle cx="110" cy="110" r="82" stroke="#00BFFF" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="110" cy="110" r="54" stroke="#B9DDF5" strokeOpacity="0.25" strokeWidth="1.5" />
          {/* Neural mesh connections */}
          <path d="M110 38 L165 82 L146 156 L74 156 L55 82 Z" stroke="#00BFFF" strokeWidth="1.6" fill="#091E42" fillOpacity="0.5" />
          <path d="M110 38 L146 156 M110 38 L74 156 M55 82 L165 82 M55 82 L146 156 M165 82 L74 156" stroke="#00BFFF" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Intelligent agent nodes */}
          <circle cx="110" cy="38" r="7" fill="#C6FF3D" />
          <circle cx="165" cy="82" r="6" fill="#00BFFF" />
          <circle cx="55" cy="82" r="6" fill="#00BFFF" />
          <circle cx="146" cy="156" r="6" fill="#FF4D00" />
          <circle cx="74" cy="156" r="6" fill="#00BFFF" />
          <circle cx="110" cy="105" r="11" fill="#06152F" stroke="#C6FF3D" strokeWidth="2.5" />
          <circle cx="110" cy="105" r="4" fill="#C6FF3D" />
        </svg>
      </div>

      {/* Main Centered Content (High Readability) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Company Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#091E42]/95 border border-[#00BFFF]/45 mb-6 backdrop-blur-sm shadow-electric-glow">
          <Cpu className="w-3.5 h-3.5 text-[#00BFFF]" />
          <span className="text-xs font-mono tracking-widest font-bold text-[#B9DDF5] uppercase">
            Organised by {config.companyName}
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-4 leading-[1.08] font-display">
          {config.eventName}
        </h1>

        {/* Supporting Tagline */}
        <p className="text-lg sm:text-2xl font-bold font-mono tracking-wide mb-5 text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] via-[#B9DDF5] to-[#C6FF3D]">
          {config.eventTagline}
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-[#B9DDF5] font-normal max-w-2xl mx-auto mb-9 leading-relaxed">
          {config.heroDescription}
        </p>

        {/* Three Key Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-3xl mx-auto mb-10">
          <div className="p-4 rounded-xl glass-navy border border-[#FFD700]/35 flex items-center gap-3 text-left hover:border-[#FFD700]/70 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#FFD700]/15 flex items-center justify-center text-[#FFD700] flex-shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-[#FFD700] block">Cash Prize Pool</span>
              <span className="text-sm font-bold text-white font-mono">{config.totalPrizePool}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl glass-navy border border-[#00BFFF]/35 flex items-center gap-3 text-left hover:border-[#00BFFF] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#00BFFF]/15 flex items-center justify-center text-[#00BFFF] flex-shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-[#00BFFF] block">Format</span>
              <span className="text-sm font-bold text-white">Online • 3-Day Challenge</span>
            </div>
          </div>

          <div className="p-4 rounded-xl glass-navy border border-[#C6FF3D]/35 flex items-center gap-3 text-left hover:border-[#C6FF3D] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#C6FF3D]/15 flex items-center justify-center text-[#C6FF3D] flex-shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-[#C6FF3D] block">Participation</span>
              <span className="text-sm font-bold text-white">Individual &amp; Team</span>
            </div>
          </div>
        </div>

        {/* Two CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {hasUnstopUrl ? (
            <a
              href={config.links.unstopEventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 text-base font-extrabold rounded-xl bg-[#C6FF3D] text-[#06152F] hover:bg-[#b5f524] transition-all duration-200 shadow-neon hover:shadow-neon-lg flex items-center justify-center gap-2.5 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Register on Unstop</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button
              onClick={onRegisterClick}
              className="w-full sm:w-auto px-8 py-4 text-base font-extrabold rounded-xl bg-[#C6FF3D] text-[#06152F] hover:bg-[#b5f524] transition-all duration-200 shadow-neon hover:shadow-neon-lg flex items-center justify-center gap-2.5 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Register on Unstop</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 text-base font-semibold rounded-xl text-white border border-[#00BFFF]/50 hover:border-[#00BFFF] hover:bg-[#091E42] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Explore the Challenge</span>
            <ArrowRight className="w-4 h-4 text-[#00BFFF]" />
          </button>
        </div>

        {/* Countdown Timer */}
        <div className="max-w-lg mx-auto p-5 rounded-2xl glass-navy border border-[#00BFFF]/35 shadow-electric-glow">
          <p className="text-[11px] font-mono tracking-widest text-[#00BFFF] uppercase mb-3 font-bold flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-ping" />
            <span>{timeLeft.label}</span>
          </p>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { val: timeLeft.days, unit: 'Days' },
              { val: timeLeft.hours, unit: 'Hours' },
              { val: timeLeft.minutes, unit: 'Mins' },
              { val: timeLeft.seconds, unit: 'Secs' },
            ].map((item) => (
              <div key={item.unit} className="bg-[#040E21] p-2.5 sm:p-3 rounded-lg border border-[#00BFFF]/20">
                <span className="block text-xl sm:text-3xl font-mono font-bold text-[#C6FF3D]">
                  {String(item.val).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs text-[#B9DDF5]/70 uppercase font-mono">
                  {item.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
