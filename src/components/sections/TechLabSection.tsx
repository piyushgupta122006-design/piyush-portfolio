import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { TECH_LAB_NODES, TechNode } from '../../data/portfolio';

type FilterTab = 'ALL' | TechNode['category'];

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'ALL', label: 'ALL TECHNOLOGIES' },
  { key: 'LANGUAGES', label: 'LANGUAGES' },
  { key: 'FRONTEND & 3D', label: 'FRONTEND & 3D' },
  { key: 'SYSTEMS & AI', label: 'SYSTEMS & AI' },
  { key: 'CLOUD & TOOLS', label: 'CLOUD & WORKFLOW' },
];

/**
 * Renders an authentic custom brand glyph per technology without heavy boxed containers.
 */
const TechGlyph: React.FC<{ id: string; accent: string }> = ({ id, accent }) => {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" fill="none">
          <path
            d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.3v.7H6S3 6.5 3 11s2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.3S16.7 2 11.9 2z"
            fill="#387EB8"
          />
          <path
            d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1H12v-.7h6s3 .3 3-4.2-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.5-2.5 2.5H10s-2.4 0-2.4 2.3v4.2S7.3 22 12.1 22z"
            fill="#FFE052"
          />
        </svg>
      );
    case 'ts':
      return (
        <span className="text-base sm:text-lg font-black font-mono text-[#3178C6] drop-shadow-[0_0_10px_rgba(49,120,198,0.6)]">
          TS
        </span>
      );
    case 'js':
      return (
        <span className="text-base sm:text-lg font-black font-mono text-[#F7DF1E] drop-shadow-[0_0_10px_rgba(247,223,30,0.5)]">
          JS
        </span>
      );
    case 'cpp':
      return (
        <span className="text-base sm:text-lg font-black font-mono text-[#659AD2] drop-shadow-[0_0_10px_rgba(101,154,210,0.6)]">
          C++
        </span>
      );
    case 'react':
      return (
        <svg viewBox="0 0 115.3 100" className="w-8 h-8">
          <ellipse cx="57.65" cy="50" rx="16.7" ry="43.5" transform="matrix(0.866 -0.5 0.5 0.866 -17.28 35.85)" fill="none" stroke="#00D8FF" strokeWidth="5.5" />
          <ellipse cx="57.65" cy="50" rx="16.7" ry="43.5" transform="matrix(-0.866 -0.5 0.5 -0.866 82.55 105.85)" fill="none" stroke="#00D8FF" strokeWidth="5.5" />
          <ellipse cx="57.65" cy="50" rx="16.7" ry="43.5" fill="none" stroke="#00D8FF" strokeWidth="5.5" />
          <circle cx="57.65" cy="50" r="8" fill="#00D8FF" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#38BDF8]">
          <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <path d="M4.6 17.5L6.8 3.8a.7.7 0 011.3-.2l3.4 6.5-6.9 7.4z" fill="#FFA000" />
          <path d="M12.4 9.4l2.1-4.1a.7.7 0 011.3.1l3.6 12.1-7-8.1z" fill="#F57C00" />
          <path d="M12.4 14.8l-7.8 2.7 7.4 4.1a.7.7 0 00.7 0l6.7-4.1-7-2.7z" fill="#FFCA28" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path d="M29.5 5.5L16.8 28.7a1 1 0 01-1.7.1L2.5 6a1 1 0 01.9-1.5h25.2a1 1 0 01.9 1z" fill="#41D1FF" />
          <path d="M19.5 3L11 16h6l-3.5 10.5L25 12h-6.5L19.5 3z" fill="#FFD62E" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10 10 0 0022 12c0-5.5-4.5-10-10-10z" />
        </svg>
      );
    default:
      return (
        <span
          className="text-xs sm:text-sm font-black font-mono uppercase tracking-tighter"
          style={{ color: accent, textShadow: `0 0 12px ${accent}66` }}
        >
          {id === 'threejs'
            ? '3D'
            : id === 'nextjs'
            ? 'NEXT'
            : id === 'wasm'
            ? 'WASM'
            : id === 'onnx'
            ? 'ONNX'
            : id === 'gemini'
            ? 'AI'
            : id === 'rapier'
            ? 'PHY'
            : 'IDE'}
        </span>
      );
  }
};

/**
 * Floating constellation skills lab without heavy enclosed cards, matching the reference video.
 */
export const TechLabSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('ALL');
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);

  const visibleNodes = useMemo(() => {
    if (filter === 'ALL') return TECH_LAB_NODES;
    return TECH_LAB_NODES.filter((n) => n.category === filter);
  }, [filter]);

  return (
    <section
      id="skills"
      className="relative z-10 w-full bg-transparent text-[#F4F4F5] font-hn px-6 py-20 sm:px-12 sm:py-28 lg:px-16 border-t border-white/[0.08]"
    >
      <style>{`
        @keyframes constellationBob {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-10px); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Eyebrow & Filter Pills */}
        <div className="flex flex-col gap-6 pb-8 border-b border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
                  05 // Interactive Constellation &bull; No Cards
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                Technology Lab
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 font-light mt-2 max-w-2xl">
                Dynamic floating constellation of production technologies powering FlashCrush, KavachScan, Study Hub, StressSense, and Kairo AI.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14151C] border border-white/10 text-[11px] font-mono uppercase tracking-wider text-zinc-300 self-start sm:self-auto">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Hover any node to inspect specs</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilter(tab.key);
                    setHoveredNode(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-mono uppercase tracking-wider border transition-all ${
                    active
                      ? 'bg-[#FF6B00] text-black border-[#FF6B00] font-bold shadow-[0_0_20px_rgba(255,107,0,0.3)]'
                      : 'bg-[#0C0D12] text-zinc-300 border-white/10 hover:border-[#FF6B00]/45 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Open Floating Constellation Stage */}
        <div className="hidden md:block relative w-full h-[460px] mt-8 rounded-3xl overflow-hidden bg-gradient-to-b from-[#0A0B10]/70 via-[#07080A]/50 to-[#0A0B10]/70 border border-white/[0.06]">
          {/* Subtle Solar Amber & Cyan ambient blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#FF6B00]/8 rounded-full blur-[110px]" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#38BDF8]/8 rounded-full blur-[110px]" />
          </div>

          {visibleNodes.map((node) => {
            const isHovered = hoveredNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHoveredNode(node)}
                onFocus={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  animation: `constellationBob ${4.2 + node.delay}s ease-in-out ${node.delay}s infinite`,
                }}
                className="group absolute flex flex-col items-center justify-center p-2 focus:outline-none z-10 hover:z-30 transition-transform duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                    isHovered
                      ? 'scale-125 bg-[#14151C] shadow-[0_0_30px_rgba(255,107,0,0.4)] border border-[#FF6B00]'
                      : 'bg-[#0C0D12]/65 border border-white/10 group-hover:border-[#FF6B00]/60'
                  }`}
                >
                  <TechGlyph id={node.id} accent={node.accent} />
                </div>
                <span
                  className={`mt-2 text-[11px] font-mono tracking-wide transition-colors whitespace-nowrap ${
                    isHovered ? 'text-[#FFA043] font-bold' : 'text-zinc-400 group-hover:text-white'
                  }`}
                >
                  {node.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Responsive Floating Wrap */}
        <div className="md:hidden grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
          {visibleNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setHoveredNode(node)}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#0C0D12]/80 border border-white/10 active:border-[#FF6B00]"
            >
              <TechGlyph id={node.id} accent={node.accent} />
              <span className="mt-2 text-xs font-mono text-white">{node.name}</span>
              <span className="text-[10px] font-mono text-zinc-400 text-center mt-1 leading-snug">
                {node.usage}
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Live Inspector Readout Bar */}
        <div className="mt-5 p-4 rounded-2xl bg-[#0C0D12] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
            <span className="text-zinc-400 uppercase text-[11px]">
              {hoveredNode ? `SPEC // ${hoveredNode.name}` : 'SYSTEM ARCHIVE SPEC'}
            </span>
          </div>
          <div className="text-white sm:text-right">
            {hoveredNode
              ? `${hoveredNode.usage} (${hoveredNode.category})`
              : `Showing ${visibleNodes.length} verified technologies across stack repositories`}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechLabSection;
