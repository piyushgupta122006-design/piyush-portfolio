import React, { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import { JOURNEY_STAGES } from '../../data/portfolio';

/**
 * Interactive 6-stage roadmap detailing SSC, HSC Science, FYCS/SYCS progression,
 * IBM SkillsBuild verified credentials, and Kairo AI active R&D.
 */
export const JourneySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(JOURNEY_STAGES[0].id);

  const activeStage =
    JOURNEY_STAGES.find((s) => s.id === selectedId) ?? JOURNEY_STAGES[0];

  return (
    <section
      id="journey"
      className="relative z-10 w-full bg-transparent text-[#F4F4F5] font-hn px-6 py-20 sm:px-12 sm:py-28 lg:px-16 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08] mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
                03 // Evolution &amp; Technical Milestones
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              My Developer Journey
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light mt-2 max-w-2xl">
              Academic progression from SSC &amp; HSC Science to B.Sc. Computer Science (SYCS) at BNN College, paired with verified IBM SkillsBuild certifications and shipped platforms.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            6 Verified Milestones
          </span>
        </div>

        {/* Split Stage Selector + Dossier Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Timeline Stage List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {JOURNEY_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#14151C] border-[#FF6B00] shadow-[0_0_25px_rgba(255,107,0,0.12)]'
                      : 'bg-[#0C0D12]/90 border-white/10 hover:border-white/25 hover:bg-[#10121A]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest">
                      <span className={isSelected ? 'text-[#FF6B00] font-bold' : 'text-zinc-500'}>
                        {stage.stageNum}
                      </span>
                      <span className="text-zinc-600">&bull;</span>
                      <span className="text-zinc-400">{stage.period}</span>
                    </div>
                    <div
                      className={`text-sm sm:text-base font-semibold mt-1 truncate ${
                        isSelected ? 'text-white' : 'text-zinc-300'
                      }`}
                    >
                      {stage.shortTitle}
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500 truncate mt-0.5">
                      {stage.institution}
                    </div>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full flex-shrink-0 transition-transform ${
                      isSelected ? 'bg-[#FF6B00] scale-125' : 'bg-zinc-700'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Dossier Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0C0D12] border border-white/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.75)] flex flex-col gap-6">
            {/* Dossier Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#FFA043] uppercase tracking-widest">
                <GraduationCap className="w-4 h-4 text-[#FF6B00]" />
                <span>
                  Dossier // {activeStage.stageNum} &mdash; {activeStage.category}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded bg-[#14151C] border border-white/10 text-[11px] font-mono text-zinc-300">
                {activeStage.period}
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeStage.title}
              </h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-zinc-400 mt-2">
                <span>{activeStage.institution}</span>
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>{activeStage.location}</span>
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              {activeStage.summary}
            </p>

            {/* Metrics Bar */}
            {activeStage.metrics && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeStage.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3 rounded-xl bg-[#14151C] border border-white/10"
                  >
                    <div className="text-[10px] font-mono uppercase text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Verified Technical Highlights */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                Verified Milestones
              </div>
              <ul className="space-y-2">
                {activeStage.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* IBM SkillsBuild Credentials with Credly Verify Buttons */}
            {activeStage.credentials && (
              <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FFA043]">
                  <Award className="w-4 h-4" />
                  <span>Credly Verified Certificates (IBM SkillsBuild)</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {activeStage.credentials.map((cred) => (
                    <div
                      key={cred.title}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-[#14151C] border border-white/10"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-white">
                          {cred.title}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                          {cred.issuer} &bull; Issued {cred.date}
                        </div>
                      </div>
                      {cred.verifyUrl && (
                        <a
                          href={cred.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B00]/15 border border-[#FF6B00]/35 text-[11px] font-mono text-[#FFA043] hover:bg-[#FF6B00] hover:text-black transition-all self-start sm:self-center font-semibold"
                        >
                          <span>Verify Badge</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.08]">
              {activeStage.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#14151C] border border-white/10 text-xs font-mono text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
