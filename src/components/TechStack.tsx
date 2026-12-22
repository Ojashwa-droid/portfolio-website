import { STACK_CATEGORIES } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function TechStack() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="skills"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-subtle py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Skills</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Technical Skills
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            Grouped across languages, backend frameworks, databases, AI workflows, tools, and Core CS.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STACK_CATEGORIES.map((group) => (
            <div key={group.index} data-season-ledge className="brutalist-box brutalist-interactive bg-surface p-5">
              <div className="flex items-center justify-between border-b border-dashed border-line/20 pb-2.5">
                <h3 className="font-sans text-base font-bold text-ink">{group.category}</h3>
                <span className="font-mono text-xs font-semibold text-skyaccent">
                  [{group.index}]
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line/20 bg-subtle px-2.5 py-1 font-mono text-xs font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
