import { ArrowUpRight, Code2 } from 'lucide-react';
import { COMPETITIVE_PROGRAMMING } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function CompetitiveProgramming() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      data-season-surface="dark"
      ref={ref}
      id="competitive-programming"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-white/15 bg-[#141416] py-12 text-white sm:py-14`}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-14">
        <div className="flex items-start gap-3">
          <Code2 className="mt-1 h-5 w-5 shrink-0 text-amberbadge" aria-hidden="true" />
          <div>
            <h2 className="font-sans text-xl font-bold text-white sm:text-2xl">
              Competitive Programming
            </h2>
            <p className="prose-justify mt-1 font-mono text-xs leading-relaxed text-zinc-300">
              {COMPETITIVE_PROGRAMMING.summary}
            </p>
          </div>
        </div>
        <a
          href={COMPETITIVE_PROGRAMMING.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-season-ledge="pill"
          className="btn-spring group inline-flex w-auto min-h-11 shrink-0 self-start items-center gap-2 rounded-full border border-white/30 bg-white/10 px-[22px] py-3 font-mono text-xs font-semibold text-white hover:bg-white/15 sm:self-center"
        >
          <span>LeetCode Profile</span>
          <ArrowUpRight className="link-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
