import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface FAQItem {
  question: string;
  problem: string;
  whatIDid: ReactNode;
  result: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How do you handle a difficult engineering problem?',
    problem:
      'In OmniSearch, one slow or malformed upload could tie up parsing threads, so a single bad file could slow down every other user.',
    whatIDid: (
      <>
        I capped uploads at <strong>40 MB</strong> and moved Tika and Whisper work onto a bounded{' '}
        <strong>3-thread executor</strong> with a <strong>30-second timeout</strong>, so heavy
        parsing could never block the reactive pipeline.
      </>
    ),
    result: 'A bad file now fails fast and alone, and the rest of the system stays responsive.',
  },
  {
    question: 'How do you stop an AI system from making things up?',
    problem: 'A model can sound confident and still be wrong, and a reader has no way to check it.',
    whatIDid: (
      <>
        I never trust model text alone. CampusCode validates every returned evidence ID against
        stored metadata and links each finding to a real file and line, and a typed output layer
        rejects malformed responses. Agentic RAG masks PII before inference and uses evaluator
        agents to check answers against the retrieved chunks.
      </>
    ),
    result:
      'Every claim can be traced to a source, and anything that cannot be verified is rejected before the user sees it.',
  },
  {
    question: 'How do you design work that takes a long time to finish?',
    problem:
      'Analyzing a whole repository takes minutes, and a request that waits that long times out and leaves the user staring at a spinner.',
    whatIDid: (
      <>
        In CampusCode, the API returns <strong>HTTP 202</strong> with a job ID straight away, an{' '}
        <strong>@Async worker</strong> does the heavy lifting, job state is saved in PostgreSQL, and
        progress streams to the UI over <strong>SSE</strong>.
      </>
    ),
    result:
      'Nothing times out, failures are recorded against a job instead of lost, and finished reports can be served from cache.',
  },
  {
    question: 'How do you keep a system reliable under resource limits?',
    problem:
      'Search and LLM calls are expensive, and unbounded work makes costs and latency unpredictable.',
    whatIDid: (
      <>
        I bound every expensive step. OmniSearch limits each turn to{' '}
        <strong>3 concurrent web queries</strong>, deduplicates results to{' '}
        <strong>10 source cards</strong>, and caps context at <strong>50,000 characters</strong>.
        The cap on context applies at every stage, from ingestion to synthesis.
      </>
    ),
    result:
      'Latency and cost stay predictable, and I can explain exactly where each limit sits and why.',
  },
];

export default function FAQSection() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const componentId = useId();

  return (
    <section
      ref={ref}
      id="faq"
      aria-labelledby="faq-heading"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-canvas py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-skyaccent">
              Engineering FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              How I solve problems and design systems
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const questionId = `${componentId}-question-${index}`;
            const answerId = `${componentId}-answer-${index}`;

            return (
              <article key={item.question} data-season-ledge className="brutalist-box bg-surface p-4 sm:p-6">
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-11 w-full items-start justify-between gap-4 rounded-sm text-left font-sans text-base font-semibold leading-snug text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-skyaccent focus-visible:outline-offset-2"
                >
                  <span className="min-w-0 flex-1 break-words">{item.question}</span>
                  <Plus
                    className={`mt-0.5 h-5 w-5 shrink-0 text-skyaccent transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mt-4 border-t border-dashed border-line/20 pt-4">
                      <div className="w-full space-y-3 font-mono text-[15px] leading-[1.65] text-body">
                        <p className="prose-justify">
                          <strong className="font-bold text-ink">Problem.</strong> {item.problem}
                        </p>
                        <p className="prose-justify">
                          <strong className="font-bold text-ink">What I did.</strong>{' '}
                          {item.whatIDid}
                        </p>
                        <p className="prose-justify">
                          <strong className="font-bold text-ink">Result.</strong> {item.result}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
