import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useHackathonConfig } from '../context/HackathonContext';

export const FAQ: React.FC = () => {
  const { config } = useHackathonConfig();
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Registration', 'Technical', 'Evaluation & Prizes', 'Grand Finale'];

  const filteredFaqs = config.faqs.filter((faq) => {
    return activeCategory === 'All' || faq.category === activeCategory;
  });

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-24 relative bg-[#040E21] border-t border-[#B9DDF5]/10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight mb-4">
            Questions &amp; Answers
          </h2>
          <p className="text-[#B9DDF5] text-base sm:text-lg">
            Clear answers on registration stages, starter source code, evaluation, prizes, and proposed finale details.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#C6FF3D] text-[#06152F] font-bold shadow-neon'
                  : 'bg-[#091E42] text-[#B9DDF5]/80 hover:text-white border border-[#B9DDF5]/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all border ${
                  isOpen
                    ? 'border-[#00BFFF] bg-[#091E42] shadow-electric-glow'
                    : 'border-[#B9DDF5]/15 bg-[#06152F]/90 hover:border-[#00BFFF]/40'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-display">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#C6FF3D] text-[#06152F] rotate-180'
                        : 'bg-[#091E42] text-[#B9DDF5]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-[#B9DDF5]/90 leading-relaxed border-t border-[#B9DDF5]/10 pt-4">
                    <p>{faq.answer}</p>
                    <div className="mt-3 text-[11px] font-mono text-[#00BFFF]">
                      CATEGORY: {faq.category.toUpperCase()}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
