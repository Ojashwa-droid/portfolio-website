import { ArrowUpRight, BookOpen } from 'lucide-react';
import { WRITING_POSTS, type WritingPost } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

function WritingCard({ post }: { post: WritingPost }) {
  return (
    <a
      href={post.articleUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-season-ledge
      className="brutalist-box brutalist-interactive group flex flex-col justify-between gap-6 bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-5 sm:flex-row sm:items-center">
        <div className="w-full shrink-0 overflow-hidden rounded-lg border border-line/20 bg-[#fffdf7] p-1.5 sm:w-44">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            width={post.coverWidth}
            height={post.coverHeight}
            loading="lazy"
            className="block h-auto w-full max-w-full rounded object-contain"
          />
        </div>

        <div className="min-w-0 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold uppercase tracking-wider text-skyaccent">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{post.platform}</span>
            </span>
            <span className="text-[11px] font-medium normal-case tracking-normal text-muted">
              {post.date}
            </span>
            <span className="text-[11px] font-medium normal-case tracking-normal text-muted">
              {post.readTime}
            </span>
          </div>

          <h3 className="mt-2 font-sans text-xl font-bold text-ink sm:text-2xl">{post.title}</h3>
          <p className="prose-justify mt-2 max-w-[70ch] font-mono text-xs leading-relaxed text-body">
            {post.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-line/20 bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span className="btn-spring inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-line bg-ink px-5 py-2.5 font-mono text-xs font-semibold text-canvas group-hover:opacity-90 sm:self-center">
        <span>Read</span>
        <ArrowUpRight className="link-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </a>
  );
}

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

        <div className="mt-8 space-y-6">
          {WRITING_POSTS.map((post) => (
            <WritingCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
