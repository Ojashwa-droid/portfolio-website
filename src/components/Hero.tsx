import { ArrowUpRight, FileDown } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-dots relative overflow-hidden border-b border-white/15 bg-black text-white"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div
          className="hero-rise mb-8 flex flex-wrap items-center justify-between gap-4"
          style={{ animationDelay: '0ms' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-300">
            {PROFILE.role}
          </p>
          <span className="inline-flex items-center rounded-xl border border-[#ffed9d] bg-amberbadge px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wide text-[#181203]">
            {PROFILE.availability}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <div>
            <h1
              className="hero-rise font-sans text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.05]"
              style={{ animationDelay: '100ms' }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="hero-rise mt-5 max-w-2xl font-mono text-sm leading-relaxed text-zinc-300 sm:text-[15px]"
              style={{ animationDelay: '200ms' }}
            >
              {PROFILE.valueStatement}
            </p>

            <div
              className="hero-rise mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '300ms' }}
            >
              <a
                href={PROFILE.liveProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-spring group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-black hover:bg-zinc-100"
              >
                <span>View live project</span>
                <ArrowUpRight className="link-arrow-icon h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumePath}
                download
                title="Downloads /resume.pdf (add public/resume.pdf before deploying)"
                className="btn-spring inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 font-sans text-sm font-semibold text-white hover:bg-white/15"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>

            <div
              className="hero-rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-300"
              style={{ animationDelay: '380ms' }}
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                LeetCode
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Email
              </a>
            </div>
          </div>

          <div
            className="hero-rise flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-white/5 p-6 text-center"
            style={{ animationDelay: '220ms' }}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-black font-mono text-xl font-bold text-skyaccent">
              {PROFILE.shortMark}
            </div>
            <p className="mt-3 font-mono text-[11px] text-zinc-400">
              [PLACEHOLDER: optional headshot image]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
