import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Compass,
  Mail,
  X,
  MapPin,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import LanyardCard from './ui/LanyardCard';
import ResumeActions from './ui/ResumeActions';

const navItems = [
  { name: 'Home', href: '#hero-main' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Journey', href: '#journey' },
  { name: 'Certs', href: '#certificates' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const Hero: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  return (
    <section
      id="hero-main"
      className="relative min-h-screen w-full overflow-x-clip bg-transparent text-[#F4F4F5] font-hn flex flex-col justify-between pt-24 pb-10 px-6 sm:px-12 lg:px-16"
    >
      {/* Subtle Ambient Background & Solar Amber Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(#F4F4F5 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-[12%] right-[4%] w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] bg-gradient-to-br from-[#FF6B00]/18 via-[#F59E0B]/6 to-transparent rounded-full blur-[130px]" />
        <div className="absolute bottom-[-8%] left-[-6%] w-[360px] h-[360px] bg-[#FF6B00]/10 rounded-full blur-[110px]" />
      </div>

      {/* Fixed Glass Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 sm:px-12 lg:px-16 border-b border-white/[0.08] bg-[#07080A]/80 backdrop-blur-xl">
        {/* Brand Logo: piyush.dev */}
        <a href="#hero-main" className="flex items-center gap-3 group">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6B00]" />
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-[#FF6B00] transition-colors font-mono">
              {PROFILE.brand}
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#14151C] border border-white/10 text-[10px] font-mono text-zinc-400">
              SYCS
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-300">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hover:text-[#FF6B00] transition-colors whitespace-nowrap"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Right Sticky Resume + Contact Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <ResumeActions variant="navbar" />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#FF6B00] text-black hover:bg-[#FFA043] transition-all duration-200 shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_28px_rgba(255,107,0,0.5)] whitespace-nowrap"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Quick Resume + Drawer Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F4F4F5] text-[#07080A] text-[10px] font-mono font-bold uppercase tracking-wider"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            className="relative z-50 flex items-center justify-center h-10 w-10 text-white focus:outline-none"
          >
          <div className="flex flex-col justify-between h-3.5 w-5">
            <span
              className={`h-[2px] w-full bg-white rounded-full transition-transform duration-300 ${
                isDrawerOpen ? 'rotate-45 translate-y-[6px]' : ''
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white rounded-full transition-opacity duration-200 ${
                isDrawerOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white rounded-full transition-transform duration-300 ${
                isDrawerOpen ? '-rotate-45 -translate-y-[6px]' : ''
              }`}
            />
          </div>
        </button>
        </div>
      </header>

      {/* Main Asymmetric Hero Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center my-auto pt-8 lg:pt-12">
        {/* Left Column: Headline, Positioning & 3 Action CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#14151C]/90 border border-[#FF6B00]/30 text-xs font-mono text-zinc-300 shadow-[0_2px_15px_rgba(255,107,0,0.1)]">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-zinc-100">Open for SWE &amp; AI Systems Roles</span>
            <span className="text-zinc-500">•</span>
            <span className="text-[#FFA043]">{PROFILE.shortLocation}</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-[0.28em] text-zinc-400">
              {PROFILE.degree} • {PROFILE.college}
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] font-black uppercase tracking-[-0.04em] leading-[0.95] text-white">
              PIYUSH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#FFA043] to-[#F59E0B]">
                GUPTA.
              </span>
            </h1>
          </div>

          <p className="max-w-xl text-base sm:text-lg font-light text-zinc-300 leading-relaxed">
            Computer Science builder from <strong className="font-medium text-white">Bhiwandi, Maharashtra</strong> crafting zero-latency <strong className="font-medium text-[#FFA043]">WebAssembly</strong> utilities, full-stack security &amp; academic platforms, and desktop AI telemetry tools.
          </p>

          {/* Primary Hero CTA Row: Projects + Prominent View & Download Resume */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B00] text-black text-xs sm:text-sm font-mono font-bold uppercase tracking-wider hover:bg-[#FFA043] transition-all duration-200 shadow-[0_0_25px_rgba(255,107,0,0.35)] hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <ResumeActions variant="hero" />
          </div>

          {/* Secondary Quick Section Jump Links */}
          <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-zinc-400">
            <a
              href="#journey"
              className="inline-flex items-center gap-1.5 hover:text-[#FFA043] transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>View Developer Journey</span>
              <span>&rarr;</span>
            </a>
            <a
              href="#certificates"
              className="inline-flex items-center gap-1.5 hover:text-[#FFA043] transition-colors"
            >
              <span>IBM Certificates Vault</span>
              <span>&rarr;</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-zinc-400" />
              <span>Initialize Contact</span>
            </a>
          </div>

          {/* Telemetry Highlight Micro-Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 mt-1 border-t border-white/[0.08] w-full text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-zinc-500 text-[10px] uppercase">FlashCrush</span>
                <span className="text-white font-semibold">29 Client Wasm Tools</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Cpu className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-zinc-500 text-[10px] uppercase">Kairo AI (In Dev)</span>
                <span className="text-white font-semibold">Python 77.8% Telemetry</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
              <MapPin className="w-4 h-4 text-[#10B981] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-zinc-500 text-[10px] uppercase">Academic Track</span>
                <span className="text-[#10B981] font-semibold">SGPA 7.09 → 7.73</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Physics Lanyard Credential Badge */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[430px] rounded-3xl p-2 bg-gradient-to-b from-white/15 via-white/5 to-[#FF6B00]/25 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,107,0,0.12)]">
            <div className="relative rounded-[20px] overflow-hidden bg-[#0C0D12] border border-white/[0.08]">
              {/* Top Window Status Badge */}
              <div className="pointer-events-none absolute top-4 inset-x-4 z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#07080A]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-zinc-200 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  <span>ONLINE // 2026</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FF6B00]/20 backdrop-blur-md border border-[#FF6B00]/40 text-[10px] font-mono uppercase tracking-widest text-[#FFA043] font-semibold">
                  {PROFILE.brand}
                </span>
              </div>

              <LanyardCard className="h-[410px] sm:h-[465px]" />

              {/* Clean Footer Strip Below 3D Canvas */}
              <div className="px-4 py-3 bg-[#0C0D12] border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono uppercase tracking-widest">
                <span className="text-zinc-300">Drag Card To Swing</span>
                <span className="px-2 py-0.5 rounded bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FFA043]">
                  Rapier 3D
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 mt-6 border-t border-white/[0.06] text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
        <span>Scroll down to engage reactive particle field</span>
        <a
          href="#about"
          className="text-[#FF6B00] hover:text-[#FFA043] transition-colors flex items-center gap-1.5"
        >
          <span>Scroll Down</span>
          <span>&darr;</span>
        </a>
      </div>

      {/* Mobile Slide-Out Navigation Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setIsDrawerOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        />
        <div
          className={`absolute top-0 right-0 h-full w-[80%] max-w-xs bg-[#0C0D12] border-l border-white/10 p-8 flex flex-col justify-between transition-transform duration-300 ${
            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B00]">
                {PROFILE.brand} // Menu
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsDrawerOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-5">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-2xl font-light text-white hover:text-[#FF6B00] transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-white/10 text-xs font-mono">
            {PROFILE.socials.slice(0, 3).map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-[#FF6B00] transition-colors"
              >
                {item.name} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
