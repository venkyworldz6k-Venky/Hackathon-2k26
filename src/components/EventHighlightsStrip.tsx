import React from 'react';
import { Code2, Clock, Trophy, Award } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const EventHighlightsStrip: React.FC = () => {
  const { config } = useHackathonConfig();

  const cards = [
    {
      icon: Code2,
      title: 'Starter AI Agent',
      description: 'Receive an existing AI Agent source code file and enhance its capabilities.',
      accent: 'text-[#00BFFF] border-[#00BFFF]/25 hover:border-[#00BFFF]/60',
    },
    {
      icon: Clock,
      title: '3-Day Challenge',
      description: 'Analyse, develop, test and improve your AI Agent.',
      accent: 'text-[#FF4D00] border-[#FF4D00]/25 hover:border-[#FF4D00]/60',
    },
    {
      icon: Trophy,
      title: `${config.totalPrizePool} Prize Pool`,
      description: 'Compete for exciting cash prizes.',
      accent: 'text-[#FFD700] border-[#FFD700]/25 hover:border-[#FFD700]/60',
    },
    {
      icon: Award,
      title: 'Participation Certificates',
      description: 'Recognition for participants who successfully complete the hackathon requirements.',
      accent: 'text-[#C6FF3D] border-[#C6FF3D]/25 hover:border-[#C6FF3D]/60',
    },
  ];

  return (
    <section className="py-14 relative bg-[#040E21] border-t border-[#B9DDF5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-[#091E42]/80 border ${card.accent} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#06152F] border border-[#B9DDF5]/15 flex items-center justify-center mb-4">
                    <Icon className={`w-5 h-5 ${card.accent.split(' ')[0]}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white font-display mb-2">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B9DDF5]/85 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
