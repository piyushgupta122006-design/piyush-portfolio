import React from 'react';
import { Download, Eye } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface ResumeActionsProps {
  variant?: 'hero' | 'compact' | 'navbar';
}

/**
 * Shared high-contrast View Resume (browser preview tab) and Download Resume (PDF download) triggers.
 */
export const ResumeActions: React.FC<ResumeActionsProps> = ({ variant = 'hero' }) => {
  if (variant === 'navbar') {
    return (
      <div className="flex items-center gap-2">
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black border border-white/25 text-[11px] font-mono font-semibold uppercase tracking-wider text-white transition-all"
        >
          <Eye className="w-3 h-3 text-[#FFA043]" />
          <span>View Resume</span>
        </a>
        <a
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeFileName}
          title="Download Resume PDF"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF6B00]/15 hover:bg-[#FF6B00] border border-[#FF6B00]/50 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#FFA043] hover:text-black transition-all"
        >
          <Download className="w-3 h-3" />
          <span className="hidden xl:inline">Download</span>
        </a>
      </div>
    );
  }

  const isCompact = variant === 'compact';

  return (
    <div className={`flex flex-wrap items-center ${isCompact ? 'gap-2.5 w-full' : 'gap-3'}`}>
      <a
        href={PROFILE.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4F4F5] hover:bg-white text-[#07080A] font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(244,244,245,0.2)] hover:-translate-y-0.5 ${
          isCompact ? 'flex-1 px-3.5 py-2.5 text-[11px]' : 'px-5 py-3 text-xs sm:text-sm'
        }`}
      >
        <Eye className="w-4 h-4" />
        <span>View Resume</span>
      </a>

      <a
        href={PROFILE.resumeUrl}
        download={PROFILE.resumeFileName}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00]/15 hover:bg-[#FF6B00] border border-[#FF6B00]/70 text-[#FFA043] hover:text-black font-mono font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 ${
          isCompact ? 'flex-1 px-3.5 py-2.5 text-[11px]' : 'px-5 py-3 text-xs sm:text-sm'
        }`}
      >
        <Download className="w-4 h-4" />
        <span>Download Resume</span>
      </a>
    </div>
  );
};

export default ResumeActions;
