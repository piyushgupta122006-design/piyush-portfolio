import React from 'react';
import { MapPin, GraduationCap, Sparkles, TrendingUp } from 'lucide-react';
import { ABOUT_PILLARS, PROFILE } from '../../data/portfolio';

/**
 * Editorial About section with a sticky portrait ID dossier card and 3 core engineering pillars.
 */
export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-10 w-full bg-transparent text-[#F4F4F5] font-hn px-6 py-20 sm:px-12 sm:py-28 lg:px-16 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.08] mb-12 lg:mb-16">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
              01 // The Philosophy &amp; Background
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
            About Piyush
          </h2>
        </div>

        {/* Video-Inspired Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Portrait & Telemetry Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#0C0D12] border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-[4/4.6] overflow-hidden bg-[#14151C]">
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D12] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#07080A]/80 border border-[#FF6B00]/30 text-[10px] font-mono text-[#FFA043] uppercase tracking-widest">
                  SYCS // Dossier
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="text-zinc-500 uppercase text-[10px]">Identity</span>
                  <span className="text-white font-semibold">{PROFILE.name}</span>
                </div>

                <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
                  <span className="text-zinc-500 uppercase text-[10px] flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Degree</span>
                  </span>
                  <span className="text-right text-zinc-200 leading-snug">
                    B.Sc. CS ({PROFILE.academicTimeline})<br />
                    <span className="text-zinc-400 text-[11px]">{PROFILE.college}</span>
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
                  <span className="text-zinc-500 uppercase text-[10px] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Base</span>
                  </span>
                  <span className="text-right text-zinc-300 text-[11px] leading-snug">
                    Dhamankar Naka, Bhiwandi,<br />
                    Thane, Maharashtra
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase text-zinc-500 mb-2">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>SGPA Progression</span>
                    </span>
                    <span className="text-[#10B981]">Rising Trajectory</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {PROFILE.sgpa.map((item) => (
                      <div
                        key={item.sem}
                        className="p-2 rounded-lg bg-[#14151C] border border-white/10 text-center"
                      >
                        <div className="text-[10px] text-zinc-400">{item.sem.split(' ')[0]} {item.sem.split(' ')[1]}</div>
                        <div className="text-sm font-bold text-white mt-0.5">{item.score}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Column + 3 Pillar Cards */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <blockquote className="p-6 sm:p-8 rounded-2xl bg-[#0C0D12]/90 border-l-4 border-[#FF6B00] border-t border-r border-b border-white/[0.08] shadow-lg">
              <p className="text-xl sm:text-3xl font-light tracking-tight leading-snug text-white">
                &ldquo;Engineering local-first software that pairs{' '}
                <span className="font-semibold text-[#FFA043]">zero-latency computation</span> with clear, purposeful interfaces — from browser WebAssembly suites to desktop AI telemetry.&rdquo;
              </p>
            </blockquote>

            <div className="space-y-5 text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              <p>
                I am a Second Year Computer Science (SYCS) undergraduate at <strong className="font-medium text-white">BNN College, Bhiwandi</strong> (Maharashtra), continuously turning classroom theory into real shipped products while climbing academically each semester (<span className="text-[#FFA043] font-mono text-sm">7.09 &rarr; 7.27 &rarr; 7.73 SGPA</span>).
              </p>
              <p>
                My engineering focuses on putting compute power and safety directly in the user&apos;s hands: I built <strong className="text-white">FlashCrush File Studio</strong> with <strong className="text-[#FF6B00]">29 client-side tools</strong> running in WebAssembly and ONNX AI with zero server uploads, shipped <strong className="text-white">KavachScan</strong> (<span className="text-[#38BDF8] font-mono text-sm">FastAPI • Docker • 40/40 tests</span>) for pre-click Indian UPI QR, phishing URL, and APK static risk triage, co-created <strong className="text-white">BNN CS Study Hub</strong> used by <strong className="text-[#10B981]">107+ students</strong> across four semesters, launched <strong className="text-white">StressSense</strong> for typing-rhythm cognitive load analysis, and am actively developing <strong className="text-white">Kairo AI Assistant</strong> for local desktop hardware telemetry.
              </p>
            </div>

            {/* 3 Numbered Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0C0D12] border border-white/10 hover:border-[#FF6B00]/40 transition-all duration-300 flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#FF6B00] mb-3">
                      <span className="font-bold">{pillar.num} //</span>
                      <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
                      <span>{pillar.title}</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
