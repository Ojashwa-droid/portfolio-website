import { ArrowUpRight, BookOpen } from 'lucide-react';
import { WRITING } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function WritingSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="writing"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-canvas py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Writing</p>
        <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Technical Writing
        </h2>

        <article className="brutalist-box brutalist-interactive mt-8 flex flex-col justify-between gap-6 bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-skyaccent">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{WRITING.platform}</span>
            </div>
            <h3 className="mt-2 font-sans text-xl font-bold text-ink sm:text-2xl">
              {WRITING.title}
            </h3>
            <p className="mt-2 font-mono text-xs leading-relaxed text-body">
              {WRITING.description}
            </p>
          </div>

          <a
            href={WRITING.articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-spring group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-ink px-5 py-2.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
          >
            <span>Read</span>
            <ArrowUpRight className="link-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
