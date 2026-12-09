import React from 'react';
import { Award, Download, ExternalLink, Eye, ShieldCheck } from 'lucide-react';
import { CERTIFICATES } from '../../data/portfolio';

/**
 * Showcases Piyush's uploaded IBM SkillsBuild certificate PDFs with visual previews,
 * direct browser viewing, instant PDF download, and Credly verification links.
 */
export const CertificatesSection: React.FC = () => {
  return (
    <section
      id="certificates"
      className="relative z-10 w-full bg-transparent text-[#F4F4F5] font-hn px-6 py-20 sm:px-12 sm:py-28 lg:px-16 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08] mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#FF6B00] font-semibold">
                04 // Verified Credentials &amp; PDF Vault
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Certificates &amp; Badges
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light mt-2 max-w-2xl">
              Official IBM SkillsBuild digital credentials — inspect the authentic certificate PDFs directly in-browser, download copies, or verify authenticity on Credly.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            {CERTIFICATES.length} IBM PDFs &bull; Credly Verified
          </span>
        </div>

        {/* 3-Column Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="rounded-3xl bg-[#0C0D12] border border-white/10 hover:border-[#FF6B00]/45 p-5 transition-all duration-300 flex flex-col justify-between gap-5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] group"
            >
              <div className="flex flex-col gap-4">
                {/* Visual Certificate Thumbnail */}
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block rounded-2xl overflow-hidden border border-white/10 bg-[#090A0F] aspect-[1.29/1]"
                >
                  <img
                    src={cert.previewImage}
                    alt={`${cert.title} — ${cert.issuer} Certificate`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#07080A]/90 border border-[#FF6B00]/40 text-[10px] font-mono text-[#FFA043] uppercase tracking-wider">
                      Open Full PDF &rarr;
                    </span>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FFA043] uppercase font-semibold">
                    {cert.category}
                  </span>
                  <span className="text-zinc-400">{cert.issuedOn}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Issued by {cert.issuer}</span>
                  </p>
                </div>
              </div>

              {/* PDF View / Download / Credly Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.08]">
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FFA043] text-black font-mono font-bold text-[11px] uppercase tracking-wider transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>

                <a
                  href={cert.pdfUrl}
                  download={cert.downloadName}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#14151C] border border-white/15 hover:border-[#FF6B00]/45 text-zinc-200 hover:text-white font-mono text-[11px] uppercase tracking-wider transition-all"
                  title={`Download ${cert.downloadName}`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save</span>
                </a>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-[#14151C] border border-white/15 hover:border-[#10B981]/50 text-[#34D399] font-mono text-[11px] uppercase tracking-wider transition-all"
                  title="Verify on Credly"
                >
                  <span>Credly</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Active Program Membership Bar */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#0C0D12] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2.5 text-zinc-200">
            <ShieldCheck className="w-4 h-4 text-[#10B981] flex-shrink-0" />
            <span>
              <strong className="text-white">GitHub Education Student Developer Pack</strong> — Active Credentialed Member
            </span>
          </div>
          <span className="text-[11px] text-[#10B981] uppercase tracking-widest">
            &bull; Verified Academic Status
          </span>
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
