import { useCallback, useEffect, useMemo, useState } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Engine, ISourceOptions } from '@tsparticles/engine';

// ============================================================================
// Tunable SnowEffect Constants
// ============================================================================
/** Maximum particles on desktop viewports (>= 768px). */
const MAX_PARTICLES_DESKTOP = 120;
/** Maximum particles on mobile viewports (< 768px). */
const MAX_PARTICLES_MOBILE = 60;
/** Radius (px) around the pointer where particles experience repulsion. */
const CURSOR_RADIUS = 120;
/** Repulse speed when the cursor moves near particles. */
const REPULSE_SPEED = 0.8;
/** Storage key for persisting the user's snow preference. */
const STORAGE_KEY = 'snow-enabled';

function getInitialSnowEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // Ignore storage errors in private browsing modes.
  }
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !prefersReduced;
}

export default function SnowEffect() {
  const [enabled, setEnabled] = useState<boolean>(getInitialSnowEnabled);
  const [ready, setReady] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Sync theme changes live from <html class="dark">.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Track viewport breakpoint for mobile particle cap.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Defer startup until after first paint so initial render stays fast.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => setReady(true), { timeout: 600 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(timerId);
  }, []);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const handleToggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in private browsing modes.
      }
      return next;
    });
  };

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: {
        enable: true,
        zIndex: 0,
      },
      fpsLimit: 60,
      detectRetina: true,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: {
            enable: true,
            mode: 'repulse',
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          repulse: {
            distance: CURSOR_RADIUS,
            duration: 0.4,
            factor: 45,
            speed: REPULSE_SPEED,
            maxSpeed: 6,
            easing: 'ease-out-quad',
          },
        },
      },
      particles: {
        number: {
          value: isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP,
          density: {
            enable: true,
            width: 1920,
            height: 1080,
          },
          limit: {
            mode: 'delete',
            value: isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP,
          },
        },
        color: {
          value: isDark ? ['#ffffff', '#e0f2fe', '#bae6fd'] : ['#60a5fa', '#7dd3fc', '#93c5fd'],
        },
        shape: {
          type: 'circle',
        },
        opacity: {
          value: isDark ? { min: 0.3, max: 0.85 } : { min: 0.35, max: 0.8 },
        },
        size: {
          value: { min: 1, max: 3.5 },
        },
        move: {
          enable: true,
          direction: 'bottom',
          speed: { min: 0.6, max: 1.8 },
          straight: false,
          outModes: {
            default: 'out',
          },
        },
        wobble: {
          enable: true,
          distance: 8,
          speed: { min: -2, max: 2 },
        },
      },
    }),
    [isDark, isMobile]
  );

  return (
    <>
      {enabled && ready && (
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          <ParticlesProvider init={particlesInit}>
            <Particles id="portfolio-snow" options={options} />
          </ParticlesProvider>
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={enabled}
        aria-label="Toggle snow effect"
        title={enabled ? 'Snow effect: On' : 'Snow effect: Off'}
        className={`btn-spring fixed bottom-5 right-5 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line/30 bg-surface/95 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skyaccent ${
          enabled ? 'text-skyaccent' : 'text-muted'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={enabled ? 'opacity-100' : 'opacity-50'}
        >
          <path d="M12 2v20" />
          <path d="m4.93 7 14.14 10" />
          <path d="m19.07 7-14.14 10" />
          <path d="m9.5 4.5 2.5 2 2.5-2" />
          <path d="m9.5 19.5 2.5-2 2.5 2" />
          <path d="m4.5 10.5 2.5-.5.5-2.5" />
          <path d="m19.5 13.5-2.5.5-.5 2.5" />
          {!enabled && <path d="M3 3 21 21" strokeWidth="2.2" />}
        </svg>
      </button>
    </>
  );
}
