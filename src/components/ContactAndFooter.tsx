import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Github, Mail, MapPin } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function ContactAndFooter() {
  const [copied, setCopied] = useState(false);
  const { ref, revealed } = useReveal<HTMLElement>();

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        ref={ref}
        id="contact"
        className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-subtle py-16 sm:py-20`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div data-season-ledge className="brutalist-box rounded-2xl bg-surface p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-skyaccent">
                  Contact
                </p>
                <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Let&apos;s talk
                </h2>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
                <p className="mt-3 font-mono text-xs text-body">{PROFILE.email}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-line bg-ink px-5 py-2.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-spring inline-flex items-center gap-1.5 rounded-full border border-line/30 bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:bg-subtle"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blueprint" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring group inline-flex items-center gap-1.5 rounded-full border border-line/30 bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:bg-subtle"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="link-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-line/30 bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink hover:bg-subtle"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  download="Ojashwa_Tripathi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-line bg-ink px-5 py-2.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-canvas py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-muted sm:flex-row sm:px-8 lg:px-14">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              GitHub
            </a>
          </nav>
          <p>Built with React, TypeScript, Vite, and Tailwind CSS.</p>
          <p>Privacy-friendly analytics, no cookies.</p>
        </div>
      </footer>
    </>
  );
}
