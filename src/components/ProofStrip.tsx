import { PROOF_STRIP } from '@/data/portfolio';

export default function ProofStrip() {
  return (
    <section aria-label="Verified key metrics" className="border-b border-line/15 bg-subtle py-4">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <ul className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs font-semibold text-ink">
          {PROOF_STRIP.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-skyaccent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
