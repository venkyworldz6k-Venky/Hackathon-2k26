import React from 'react';
import {
  Bot,
  Search,
  Sparkles,
  CheckCircle2,
  UploadCloud,
  ArrowRight,
  ArrowDown,
  Terminal,
} from 'lucide-react';

export const About: React.FC = () => {
  const pipeline = [
    {
      step: '01',
      label: 'Starter AI Agent',
      detail: 'Receive the baseline AI Agent source code file via official email.',
      icon: Bot,
      color: 'text-[#00BFFF] border-[#00BFFF]/40',
    },
    {
      step: '02',
      label: 'Analyse',
      detail: 'Inspect agent architecture, reasoning loops, and limitations.',
      icon: Search,
      color: 'text-[#B9DDF5] border-[#B9DDF5]/35',
    },
    {
      step: '03',
      label: 'Enhance',
      detail: 'Build new features, intelligent automation, and performance upgrades.',
      icon: Sparkles,
      color: 'text-[#C6FF3D] border-[#C6FF3D]/40',
    },
    {
      step: '04',
      label: 'Test',
      detail: 'Debug, benchmark, and validate reliability across edge cases.',
      icon: CheckCircle2,
      color: 'text-[#00BFFF] border-[#00BFFF]/40',
    },
    {
      step: '05',
      label: 'Submit',
      detail: 'Deliver your enhanced AI Agent and technical documentation.',
      icon: UploadCloud,
      color: 'text-[#FF4D00] border-[#FF4D00]/45',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#06152F] border-t border-[#B9DDF5]/10 overflow-hidden bg-circuit-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: "Your Challenge. Your Innovation." */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091E42] border border-[#00BFFF]/35 text-[#00BFFF] text-xs font-mono font-bold tracking-wider uppercase">
              <Terminal className="w-3.5 h-3.5" />
              <span>ABOUT THE CHALLENGE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-[1.1]">
              Your Challenge. <br />
              <span className="text-[#00BFFF]">Your Innovation.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#B9DDF5] leading-relaxed">
              Welcome to the <strong className="text-white">AI Agent Development &amp; Enhancement Hackathon 2026</strong>, organised by <strong className="text-white">Proton Solutions</strong>! This hackathon provides an opportunity for students, developers, programmers and AI enthusiasts to explore Agentic AI through practical development and innovation.
            </p>

            <p className="text-sm sm:text-base text-[#B9DDF5]/85 leading-relaxed">
              Participants will receive a <strong className="text-white">starter AI Agent source code file through email</strong>. Their task is to understand how the existing agent works, identify areas for improvement and enhance it by adding new features and capabilities. The main goal is to transform the provided AI Agent into a <strong className="text-[#C6FF3D]">smarter, more efficient and more powerful solution</strong>, showcasing coding skills, creativity, technical knowledge and problem-solving abilities.
            </p>

            <div className="p-4 rounded-xl bg-[#091E42] border border-[#00BFFF]/25 text-xs font-mono text-[#B9DDF5] space-y-1.5">
              <p className="text-[#00BFFF] font-bold uppercase">Key Engineering Focus</p>
              <p>• Architecture analysis &amp; bottleneck identification</p>
              <p>• Feature expansion &amp; intelligent automation</p>
              <p>• Rigorous testing, debugging &amp; technical documentation</p>
            </div>
          </div>

          {/* Right Side: Visual Workflow Pipeline */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-navy border border-[#00BFFF]/35 shadow-electric-glow">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#B9DDF5]/15">
                <span className="text-xs font-mono uppercase tracking-widest text-[#00BFFF] font-bold">
                  AI AGENT ENHANCEMENT PIPELINE
                </span>
                <span className="text-[11px] font-mono text-[#C6FF3D]">
                  5-STAGE WORKFLOW
                </span>
              </div>

              <div className="space-y-3">
                {pipeline.map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <React.Fragment key={node.step}>
                      <div className="p-4 rounded-2xl bg-[#040E21]/90 border border-[#B9DDF5]/15 hover:border-[#00BFFF]/50 transition-all flex items-center gap-4 group">
                        <div className={`w-11 h-11 rounded-xl bg-[#091E42] border ${node.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-[#00BFFF] font-bold">
                              {node.step}
                            </span>
                            <h3 className="text-base font-bold text-white font-display">
                              {node.label}
                            </h3>
                          </div>
                          <p className="text-xs text-[#B9DDF5]/80 mt-0.5">{node.detail}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#00BFFF]/40 group-hover:text-[#C6FF3D] transition-colors hidden sm:block" />
                      </div>
                      {idx < pipeline.length - 1 && (
                        <div className="flex justify-center">
                          <ArrowDown className="w-4 h-4 text-[#00BFFF]/50" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
