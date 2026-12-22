import { PROOF_STRIP } from '@/data/portfolio';

export default function ProofStrip() {
  return (
    <section aria-label="Verified key metrics" className="border-b border-line/15 bg-subtle py-4">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-2 font-mono text-xs font-semibold text-ink sm:flex sm:flex-wrap sm:justify-between">
          {PROOF_STRIP.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
