import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function EducationSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="education"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-canvas py-14 sm:py-16`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Education</p>
        <div data-season-ledge className="brutalist-box brutalist-interactive mt-4 flex flex-col justify-between gap-4 bg-surface p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-skyaccent" aria-hidden="true" />
            <div>
              <h2 className="font-sans text-xl font-bold text-ink sm:text-2xl">
                {EDUCATION.institution}
              </h2>
              <p className="mt-1 font-mono text-xs text-body">
                {EDUCATION.degree} ({EDUCATION.period})
              </p>
            </div>
          </div>
          <p className="font-mono text-sm font-bold text-ink">{EDUCATION.cgpa}</p>
        </div>
      </div>
    </section>
  );
}
