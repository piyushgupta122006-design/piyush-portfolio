import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
  Youtube,
  Globe,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import ResumeActions from '../ui/ResumeActions';

const renderSocialIcon = (name: string) => {
  switch (name) {
    case 'GitHub':
      return <Github className="w-4 h-4 text-[#FF6B00]" />;
    case 'LinkedIn':
      return <Linkedin className="w-4 h-4 text-[#FF6B00]" />;
    case 'YouTube':
      return <Youtube className="w-4 h-4 text-[#FF6B00]" />;
    case 'Instagram':
      return <Instagram className="w-4 h-4 text-[#FF6B00]" />;
    default:
      return <Globe className="w-4 h-4 text-[#FF6B00]" />;
  }
};

/**
 * Dual-panel Contact section pairing a Direct Channel dossier with an email-redirecting dispatch console.
 */
export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [mumbaiTime, setMumbaiTime] = useState('');
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [dispatchedUrl, setDispatchedUrl] = useState<string | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const time = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        setMumbaiTime(`${time} IST (GMT+5:30)`);
      } catch {
        setMumbaiTime('IST (GMT+5:30)');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] Message from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${senderEmail.trim()}\n\nProject Scope & Message:\n${message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDispatchedUrl(mailtoHref);
    window.location.href = mailtoHref;
  };

  const scrollToTop = () => {
    const lenis = (window as { __lenis?: { scrollTo: (target: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 w-full bg-[#07080A]/75 text-[#F4F4F5] font-hn px-6 pt-20 pb-10 sm:px-12 sm:pt-28 lg:px-16 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Heading */}
        <div className="pb-10 border-b border-white/[0.08] mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
              06 // Initiate Collaboration
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-light mt-3 max-w-2xl">
            Open to SWE internships, high-performance full-stack web builds, client-side WebAssembly utilities, and AI system collaborations.
          </p>
        </div>

        {/* Video-Matched Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Panel: Direct Channel + Verified Social Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl bg-[#0C0D12] border border-white/10 p-6 sm:p-7 flex flex-col gap-5 shadow-[0_16px_45px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="text-lg font-bold text-white">Direct Channel</h3>
                <span className="px-2.5 py-0.5 rounded bg-[#10B981]/15 border border-[#10B981]/30 text-[10px] font-mono text-[#10B981]">
                  ACTIVE
                </span>
              </div>

              {/* 1-Click Copy Email Box */}
              <div className="p-3.5 rounded-2xl bg-[#14151C] border border-white/10 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase text-zinc-400 flex items-center gap-1.5">
                    <Mail className="w-3 h-3 text-[#FF6B00]" />
                    <span>Electronic Mail</span>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs sm:text-sm font-mono font-medium text-white hover:text-[#FFA043] truncate block mt-0.5"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-xl bg-[#FF6B00] hover:bg-[#FFA043] text-black text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 flex-shrink-0 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone, Location & Time Metadata */}
              <div className="space-y-3 text-xs font-mono border-t border-white/[0.08] pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>MOBILE</span>
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-zinc-200 hover:text-[#FFA043] transition-colors font-semibold"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-zinc-500 flex items-center gap-1.5 flex-shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>LOCATION</span>
                  </span>
                  <span className="text-zinc-200 text-right leading-snug">
                    Dhamankar Naka, Bhiwandi,<br />
                    Thane, Maharashtra
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>TIME ZONE</span>
                  </span>
                  <span className="text-[#FFA043]">{mumbaiTime || 'IST (GMT+5:30)'}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500">RESPONSE</span>
                  <span className="text-[#10B981] font-semibold">&lt; 24 Hours</span>
                </div>
              </div>

              {/* Verified Channels List */}
              <div className="pt-4 border-t border-white/[0.08]">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  Verified Channels
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {PROFILE.socials.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#14151C] border border-white/10 hover:border-[#FF6B00]/45 transition-all group"
                    >
                      <div className="flex items-center gap-2.5 text-xs font-mono">
                        {renderSocialIcon(item.name)}
                        <span className="text-white font-semibold">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 group-hover:text-[#FFA043]">
                        <span className="truncate max-w-[150px] sm:max-w-none">{item.handle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Resume View & Download inside Direct Channel */}
              <div className="pt-4 border-t border-white/[0.08]">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  Curriculum Vitae (PDF)
                </div>
                <ResumeActions variant="compact" />
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Console Dispatch Form (mailto redirect) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleDispatchSubmit}
              className="h-full rounded-3xl bg-[#0C0D12] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_16px_45px_rgba(0,0,0,0.75)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <div className="flex items-center gap-1.5 mr-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                    </div>
                    <Terminal className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span className="text-zinc-300 uppercase tracking-widest">
                      CONSOLE // DISPATCH_MESSAGE
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-widest">
                    READY
                  </span>
                </div>

                <div className="space-y-5 font-mono">
                  <div>
                    <label
                      htmlFor="dispatch-name"
                      className="block text-[11px] uppercase tracking-widest text-zinc-400 mb-2"
                    >
                      Your Name / Identifier
                    </label>
                    <input
                      id="dispatch-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Recruiter / Collaborator Name"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#14151C] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-email"
                      className="block text-[11px] uppercase tracking-widest text-zinc-400 mb-2"
                    >
                      Contact Email
                    </label>
                    <input
                      id="dispatch-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#14151C] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-message"
                      className="block text-[11px] uppercase tracking-widest text-zinc-400 mb-2"
                    >
                      Project Scope &amp; Inquiry
                    </label>
                    <textarea
                      id="dispatch-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your opportunity, project scope, or collaboration idea..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#14151C] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#FF6B00] hover:bg-[#FFA043] text-black font-mono font-bold text-xs sm:text-sm uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(255,107,0,0.3)] hover:shadow-[0_0_35px_rgba(255,107,0,0.5)]"
                >
                  <span>Transmit Dispatch (Open Email)</span>
                  <Send className="w-4 h-4" />
                </button>

                {dispatchedUrl && (
                  <div className="p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-xs font-mono text-[#34D399] flex flex-wrap items-center justify-between gap-2">
                    <span>✓ Email composer triggered for {PROFILE.email}</span>
                    <a
                      href={dispatchedUrl}
                      className="underline text-white hover:text-[#FFA043]"
                    >
                      Retry mail app
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Compact Footer Bar matching video */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <span className="text-white font-bold">{PROFILE.brand}</span>
            <span className="text-zinc-600">//</span>
            <span>PIYUSH GUPTA</span>
            <span className="text-zinc-600">&bull;</span>
            <span>B.Sc. CS (SYCS) &bull; BNN College Bhiwandi</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-[#14151C] border border-white/10 hover:border-[#FF6B00]/50 text-xs font-mono uppercase tracking-widest text-[#FF6B00] hover:text-[#FFA043] transition-all"
          >
            Back To Top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
