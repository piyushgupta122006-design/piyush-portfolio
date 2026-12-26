import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Lock,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../../data/portfolio';

/**
 * Renders an enhanced studio bezel mockup or raw app screenshot inside a dark browser frame.
 */
const ProjectPreviewMedia: React.FC<{ project: ProjectItem; tall?: boolean }> = ({
  project,
  tall = false,
}) => {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-white/10 bg-[#090A0F] group/img ${
        tall ? 'aspect-[16/10]' : 'aspect-[16/9.5]'
      }`}
    >
      {/* Subtle Solar Amber & Emerald radial backdrop lighting */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-[#FF6B00]/15 via-transparent to-[#38BDF8]/10 blur-2xl pointer-events-none opacity-60 group-hover/img:opacity-90 transition-opacity duration-500" />

      {project.imageFrameStyle === 'raw-bezel' ? (
        <div className="relative h-full w-full p-3 sm:p-4 flex flex-col justify-center">
          <div className="w-full h-full rounded-xl overflow-hidden border border-white/15 bg-[#0C0D12] shadow-[0_16px_40px_rgba(0,0,0,0.85)] flex flex-col">
            {/* Minimal dark browser chrome bar for raw app screenshots */}
            <div className="flex items-center justify-between px-3 py-2 bg-[#14151C] border-b border-white/[0.08] flex-shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-[#FF6B00]/80" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[65%]">
                {project.liveUrl?.replace('https://', '') || project.title}
              </span>
              <span className="text-[9px] font-mono text-[#10B981]">LIVE</span>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.title}
          className="relative w-full h-full object-cover object-center transition-transform duration-500 group-hover/img:scale-[1.03]"
        />
      )}

      {/* Top status badge (studio previews only so browser chrome remains unobstructed) */}
      {project.statusLabel && project.imageFrameStyle !== 'raw-bezel' && (
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#07080A]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-[#FFA043]">
          {project.statusLabel}
        </span>
      )}
    </div>
  );
};

/**
 * Reusable project action buttons with private-repo handling.
 */
const ProjectActions: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="flex flex-wrap items-center gap-3 pt-2">
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF6B00] text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#FFA043] transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)]"
      >
        <span>Live Preview</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    )}
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#14151C] border border-white/15 text-zinc-200 hover:border-[#FF6B00]/45 hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
      >
        <Github className="w-3.5 h-3.5" />
        <span>Source</span>
      </a>
    )}
    {project.isPrivateRepo && (
      <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#14151C] border border-[#FF6B00]/30 text-[#FFA043] font-mono text-xs uppercase tracking-wider">
        <Lock className="w-3.5 h-3.5" />
        <span>In Development • Private Repo</span>
      </span>
    )}
  </div>
);

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.categoryTags.includes(activeCategory));
  }, [activeCategory]);

  const spotlightProjects =
    activeCategory === 'ALL'
      ? filteredProjects.filter((p) => p.spotlight)
      : [];

  const spotlightIds = new Set(spotlightProjects.map((p) => p.id));
  const gridProjects = filteredProjects.filter((p) => !spotlightIds.has(p.id));

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-transparent text-[#F4F4F5] font-hn px-6 py-20 sm:px-12 sm:py-28 lg:px-16 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header & Filter Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-white/[0.08] mb-10">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
                02 // Authentic Portfolio &bull; {PROJECTS.length} Engineering Builds
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light mt-2 max-w-xl">
              Production web platforms, zero-upload WebAssembly suites, desktop telemetry AI, and cognitive behavioral analytics.
            </p>
          </div>

          {/* Category Filter Tabs matching reference video */}
          <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 shrink-0">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const label = category === 'ALL' ? `ALL WORK (${PROJECTS.length})` : category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-2 rounded-xl text-[11px] font-mono uppercase tracking-wider whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-[#FF6B00] text-black border-[#FF6B00] font-bold shadow-[0_0_20px_rgba(255,107,0,0.3)]'
                      : 'bg-[#0C0D12] text-zinc-300 border-white/10 hover:border-[#FF6B00]/40 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Spotlight Projects (#01 FlashCrush & #02 KavachScan when viewing ALL WORK) */}
        {spotlightProjects.map((spotlightProject) => (
          <article
            key={spotlightProject.id}
            className="mb-8 rounded-3xl bg-[#0C0D12] border border-[#FF6B00]/25 hover:border-[#FF6B00]/50 p-6 sm:p-8 transition-all duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <ProjectPreviewMedia project={spotlightProject} tall />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FFA043] font-semibold">
                    {spotlightProject.num} // {spotlightProject.primaryTag}
                  </span>
                  <span className="text-zinc-400">Spotlight Build &bull; {spotlightProject.year}</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
                    {spotlightProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#FFA043] mt-1">
                    {spotlightProject.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  {spotlightProject.description}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-3">
                  {spotlightProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-xl bg-[#14151C] border border-white/10"
                    >
                      <div className="text-[10px] font-mono uppercase text-zinc-400">{m.label}</div>
                      <div className="text-sm sm:text-base font-bold text-white mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                  {spotlightProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {spotlightProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#14151C] border border-white/10 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectActions project={spotlightProject} />
              </div>
            </div>
          </article>
        ))}

        {/* 2-Column Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {gridProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl bg-[#0C0D12] border border-white/10 hover:border-[#FF6B00]/45 p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between gap-5 shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
            >
              <div className="flex flex-col gap-5">
                <ProjectPreviewMedia project={project} />

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-[#14151C] border border-white/10 text-[#FFA043] uppercase font-semibold">
                    {project.num} // {project.primaryTag}
                  </span>
                  <span className="text-zinc-400">{project.year}</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1">{project.subtitle}</p>
                  {project.teamNote && (
                    <p className="text-[11px] font-mono text-[#10B981] mt-1">{project.teamNote}</p>
                  )}
                </div>

                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  {project.description}
                </p>

                {/* Exact Language Percentage Bar for Kairo AI Assistant */}
                {project.languageBreakdown && (
                  <div className="p-3.5 rounded-xl bg-[#14151C] border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-[#FF6B00]" />
                        <span>Repository Language Composition</span>
                      </span>
                      <span className="text-[#FFA043]">Verified Ratio</span>
                    </div>
                    <div className="h-2 w-full rounded-full overflow-hidden flex bg-[#07080A]">
                      {project.languageBreakdown.map((lang) => (
                        <div
                          key={lang.name}
                          style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                          title={`${lang.name}: ${lang.percent}%`}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono">
                      {project.languageBreakdown.map((lang) => (
                        <span key={lang.name} className="inline-flex items-center gap-1.5 text-zinc-200">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: lang.color }}
                          />
                          <span>{lang.name}</span>
                          <span className="text-zinc-400">{lang.percent}%</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Compact Metrics Row */}
                <div className="grid grid-cols-3 gap-2.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-2.5 rounded-xl bg-[#14151C]/80 border border-white/[0.07]"
                    >
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">{m.label}</div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-3 border-t border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-[#14151C] border border-white/10 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectActions project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
