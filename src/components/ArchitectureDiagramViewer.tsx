import { useEffect, useId, useRef, useState } from 'react';
import { ExternalLink, Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { TransformComponent, TransformWrapper, useControls } from 'react-zoom-pan-pinch';
import type { ProjectItem } from '@/data/portfolio';

interface ArchitectureDiagramViewerProps {
  project: Pick<
    ProjectItem,
    'title' | 'diagramUrl' | 'diagramWidth' | 'diagramHeight' | 'diagramAlt'
  >;
}

interface DiagramZoomControlsProps {
  scale: number;
}

function DiagramZoomControls({ scale }: DiagramZoomControlsProps) {
  const { fitToView, zoomIn, zoomOut } = useControls();
  const minScale = 0.1;
  const maxScale = 5;

  return (
    <div className="flex items-center gap-2">
      <output
        aria-label="Zoom level"
        className="min-w-12 text-center font-mono text-xs tabular-nums text-white/75"
      >
        {Math.round(scale * 100)}%
      </output>
      <button
        type="button"
        aria-label="Zoom out"
        disabled={scale <= minScale}
        onClick={() => void zoomOut(0.25, 180)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ZoomOut className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Zoom in"
        disabled={scale >= maxScale}
        onClick={() => void zoomIn(0.25, 180)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ZoomIn className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Fit diagram to screen"
        onClick={() =>
          void fitToView({
            mode: 'contain',
            minScale,
            maxScale,
            animationTime: 180,
          })
        }
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 font-mono text-xs font-medium text-white hover:bg-white/10"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Fit
      </button>
    </div>
  );
}

export default function ArchitectureDiagramViewer({ project }: ArchitectureDiagramViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogReady, setDialogReady] = useState(false);
  const [scale, setScale] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();
      setDialogReady(true);
      return;
    }

    setDialogReady(false);
    if (dialog.open) dialog.close();
  }, [isOpen]);

  const closeViewer = () => setIsOpen(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setScale(1);
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-black/25 px-3 py-1.5 font-mono text-[11px] font-semibold text-black hover:bg-black/5"
      >
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        View full diagram
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        aria-modal="true"
        onCancel={closeViewer}
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        onKeyDownCapture={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeViewer();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
        className="m-auto max-h-[calc(100dvh-1rem)] w-[min(96vw,80rem)] max-w-[80rem] overflow-hidden rounded-xl border border-white/20 bg-zinc-950 p-0 text-white shadow-2xl backdrop:bg-black/80"
      >
        <div className="flex max-h-[calc(100dvh-1rem)] flex-col p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id={titleId} className="font-sans text-lg font-bold text-white sm:text-xl">
                {project.title} architecture diagram
              </h2>
              <p id={descriptionId} className="mt-1 font-mono text-xs text-white/65">
                Scroll or pinch to zoom, then drag to pan. Use the controls to adjust the view.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.diagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} architecture diagram in a new tab`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 font-mono text-xs font-medium text-white hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Open original</span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close diagram viewer"
                onClick={closeViewer}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {dialogReady && (
            <TransformWrapper
              key={project.diagramUrl}
              initialScale={1}
              minScale={0.1}
              maxScale={5}
              fitOnInit="contain"
              wheel={{ step: 0.15 }}
              pinch={{ step: 5 }}
              panning={{ velocityDisabled: true }}
              doubleClick={{ mode: 'toggle' }}
              keyboard={{ disabled: false }}
              onTransform={(_ref, state) => setScale(state.scale)}
            >
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3">
                <p className="font-mono text-[11px] text-white/55">
                  Drag to pan · Pinch to zoom on touchscreens
                </p>
                <DiagramZoomControls scale={scale} />
              </div>
              <div className="mt-3 h-[min(68dvh,52rem)] min-h-48 w-full overflow-hidden rounded-lg bg-white">
                <TransformComponent wrapperClass="!h-full !w-full">
                  <img
                    src={project.diagramUrl}
                    alt={project.diagramAlt}
                    width={project.diagramWidth}
                    height={project.diagramHeight}
                    draggable={false}
                    className="block h-auto w-auto max-h-full max-w-full select-none object-contain"
                  />
                </TransformComponent>
              </div>
            </TransformWrapper>
          )}
        </div>
      </dialog>
    </>
  );
}
