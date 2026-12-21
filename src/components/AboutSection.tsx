import { ABOUT, PROFILE } from '@/data/portfolio';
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
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:gap-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">About</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              About Me
            </h2>
            <p className="prose-justify mt-5 font-mono text-sm leading-relaxed text-body">
              {ABOUT.text}
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <figure className="brutalist-box mx-auto w-44 max-w-full overflow-hidden rounded-full bg-black p-1.5 sm:w-52 md:mx-0 md:w-60">
              <img
                src={PROFILE.profileImageUrl}
                alt={PROFILE.profileImageAlt}
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-square w-full rounded-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
