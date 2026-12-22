import { useEffect, useState } from 'react';
import { FileDown, Moon, Sun } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import type { Season } from '@/seasons/types';
import ScrollProgress from './ScrollProgress';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  season: Season | null;
  seasonEnabled: boolean;
  onToggleSeason: () => void;
}

export default function Header({
  isDark,
  onToggleTheme,
  season,
  seasonEnabled,
  onToggleSeason,
}: HeaderProps) {
  const [activeHref, setActiveHref] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash;
    }
    return NAV_ITEMS[0].href;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const SeasonIcon = season?.icon;

  return (
    <header className="sticky top-0 z-40 border-b border-line/15 bg-canvas">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-14">
        <a
          href="#top"
          className="min-w-0 truncate whitespace-nowrap font-mono text-xs font-semibold tracking-wider text-ink hover:opacity-75 sm:text-sm"
        >
          {PROFILE.shortMark} <span className="text-muted">//</span> {PROFILE.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-mono text-xs font-medium text-muted hover:bg-subtle hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {season && SeasonIcon && (
            <button
              type="button"
              onClick={onToggleSeason}
              aria-label={season.toggleLabel.ariaLabel}
              aria-pressed={seasonEnabled}
              title={seasonEnabled ? season.toggleLabel.enabled : season.toggleLabel.disabled}
              className={`btn-spring inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/20 bg-surface hover:bg-subtle ${
                seasonEnabled ? 'text-skyaccent' : 'text-muted'
              }`}
            >
              <SeasonIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="btn-spring inline-flex h-9 items-center gap-1.5 rounded-full border border-line/20 bg-surface px-3 font-mono text-xs font-medium text-ink hover:bg-subtle"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            download="Ojashwa_Tripathi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download resume"
            className="btn-spring inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-ink px-3.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Quick section navigation"
        className="no-scrollbar flex w-full snap-x snap-mandatory items-center gap-[7px] overflow-x-auto whitespace-nowrap border-t border-line/10 px-4 py-2 sm:px-8 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeHref === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActiveHref(item.href)}
              className={`btn-spring flex-1 shrink-0 snap-start rounded-full border py-1 text-center font-mono text-[clamp(11px,3.2vw,14px)] font-medium px-[clamp(8px,2.5vw,14px)] ${
                isActive
                  ? 'border-skyaccent/60 bg-skyaccent/15 text-skyaccent'
                  : 'border-line/15 bg-subtle text-ink'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
      <ScrollProgress />
    </header>
  );
}
