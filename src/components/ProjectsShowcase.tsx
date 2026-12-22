import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Layers } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import ArchitectureDiagramViewer from './ArchitectureDiagramViewer';

export default function ProjectsShowcase() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];
  const { ref: sectionRef, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`reveal ${revealed ? 'reveal-in' : ''} border-b border-line/15 bg-canvas py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Featured Projects
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Three Shipped Backend &amp; GenAI Systems
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-muted">
            Structured around what each system does, how it is built, and why the engineering
            constraints matter.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-season-ledge
              className="brutalist-box brutalist-interactive flex flex-col justify-between bg-surface p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-line/25 pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-skyaccent">
                      {project.index}
                    </span>
                    <h3 className="mt-1 font-sans text-2xl font-bold text-ink">{project.title}</h3>
                    <p className="mt-1 font-mono text-xs text-muted">{project.summary}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-skyaccent">
                    What I built
                  </p>
                  <p className="prose-justify mt-1 max-w-[70ch] font-mono text-xs leading-relaxed text-body lg:!text-left">
                    {project.whatIBuilt}
                  </p>
                </div>

                <div className="mt-4 border-t border-dashed border-line/20 pt-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-skyaccent">
                    How
                  </p>
                  <ul className="mt-1.5 space-y-2">
                    {project.how.map((bullet) => (
                      <li
                        key={bullet}
                        className="prose-justify max-w-[70ch] font-mono text-xs leading-relaxed text-body before:mr-2 before:text-skyaccent before:content-['▸'] lg:!text-left"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-dashed border-line/20 pt-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-skyaccent">
                    Why it matters
                  </p>
                  <p className="prose-justify mt-1 max-w-[70ch] font-mono text-xs leading-relaxed text-body lg:!text-left">
                    {project.whyItMatters}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line/20 bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-line/20 pt-4">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-spring group inline-flex items-center gap-1.5 rounded-full border border-line bg-ink px-3.5 py-1.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="link-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}

                  <a
                    href="#case-study"
                    onClick={() => setSelectedId(project.id)}
                    className="btn-spring inline-flex items-center gap-1 rounded-full border border-line/30 px-3 py-1.5 font-mono text-[11px] font-semibold text-ink hover:bg-subtle"
                  >
                    <span>Full case study</span>
                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          id="case-study"
          data-season-surface="dark"
          data-season-ledge
          className="blueprint-grid relative isolate mt-14 overflow-hidden rounded-2xl border border-black p-5 text-white shadow-lg sm:p-8 lg:p-10"
        >
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-white/60">
            <span>0 ··· 5 ··· 10 ··· 15 ··· 20 ··· 25</span>
            <span className="hidden sm:inline">CASE STUDY &amp; ARCHITECTURE</span>
          </div>

          <div className="flex flex-col justify-between gap-4 border-b border-white/20 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a7f3d0]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Full Case Study</span>
              </div>
              <h3 className="mt-1 font-sans text-2xl font-bold text-white sm:text-3xl">
                {activeProject.index} {activeProject.title}: {activeProject.summary}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Select project case study"
              className="flex flex-wrap gap-2"
            >
              {PROJECTS.map((project) => {
                const isSelected = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(project.id)}
                    className={`btn-spring rounded-full border px-4 py-2 font-mono text-xs font-semibold ${
                      isSelected
                        ? 'border-white bg-white text-black'
                        : 'border-white/30 bg-black/25 text-white hover:bg-black/40'
                    }`}
                  >
                    {project.index} {project.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={activeProject.id} className="case-stage-in">
            <div className="mt-6 rounded-xl border border-white/20 bg-black/25 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a7f3d0]">
                Problem
              </p>
              <p className="prose-justify mt-1 max-w-[70ch] font-mono text-xs leading-relaxed text-white">
                {activeProject.caseStudy.problem}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {activeProject.caseStudy.architecture.map((stage, idx) => (
                <div
                  key={stage.step}
                  data-season-surface="light"
                  className="relative flex flex-col justify-between rounded-xl border border-black bg-[#f8fafc] p-5 text-black shadow-[4px_4px_0_0_#000]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-dashed border-black/25 pb-2">
                      <span className="font-mono text-xs font-bold text-[#0F5C48]">
                        STAGE {stage.step}
                      </span>
                      {idx < activeProject.caseStudy.architecture.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-black/50" aria-hidden="true" />
                      )}
                    </div>
                    <h4 className="mt-3 font-sans text-base font-bold text-black">{stage.title}</h4>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-700">
                      {stage.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <figure data-season-surface="light" className="mt-6 overflow-hidden rounded-xl border border-black bg-[#fffdf7] p-2 text-black shadow-[4px_4px_0_0_#000] sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-black/20 pb-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F5C48]">
                  Architecture Diagram: {activeProject.title}
                </span>
                <ArchitectureDiagramViewer project={activeProject} />
              </div>
              <img
                src={activeProject.diagramUrl}
                alt={activeProject.diagramAlt}
                width={activeProject.diagramWidth}
                height={activeProject.diagramHeight}
                className="h-auto w-full max-w-full rounded-lg object-contain"
              />
              <figcaption className="mt-3 font-mono text-xs leading-relaxed text-zinc-700">
                {activeProject.diagramCaption}
              </figcaption>
            </figure>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/20 bg-black/30 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a7f3d0]">
                  Key decisions
                </p>
                <ul className="mt-2 space-y-1.5 font-mono text-xs leading-relaxed text-white">
                  {activeProject.caseStudy.keyDecisions.map((d) => (
                    <li key={d}>▸ {d}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/20 bg-black/30 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a7f3d0]">
                  Hard problem and how I solved it
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-white">
                  {activeProject.caseStudy.hardProblem}
                </p>
              </div>

              <div className="rounded-xl border border-white/20 bg-black/30 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a7f3d0]">
                  What I would improve next
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-white">
                  {activeProject.caseStudy.improveNext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
