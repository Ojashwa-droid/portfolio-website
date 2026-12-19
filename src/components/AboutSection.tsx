import { ABOUT } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function AboutSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-subtle py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">About</p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            About Me
          </h2>
          <p className="mt-5 font-mono text-sm leading-relaxed text-body">{ABOUT.text}</p>
        </div>
      </div>
    </section>
  );
}
