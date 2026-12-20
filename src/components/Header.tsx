import { useEffect, useState } from 'react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/15 bg-canvas">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="btn-spring inline-flex h-9 w-9 items-center justify-center rounded-md border border-line/20 text-ink hover:bg-subtle lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#top"
              className="font-mono text-xs font-semibold tracking-wider text-ink hover:opacity-75 sm:text-sm"
            >
              {PROFILE.shortMark} <span className="text-muted">//</span> {PROFILE.name}
            </a>
          </div>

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

          <div className="flex items-center gap-2">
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
              download
              aria-label="Download resume"
              title="Downloads /resume.pdf (add public/resume.pdf before deploying)"
              className="btn-spring inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-ink px-3.5 font-mono text-xs font-semibold text-canvas hover:opacity-90"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Quick section navigation"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-line/10 px-4 py-2 lg:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="btn-spring shrink-0 rounded-full border border-line/15 bg-subtle px-3 py-1 font-mono text-[11px] font-medium text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="menu-in h-full w-72 overflow-y-auto border-r border-line/20 bg-canvas p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-line/15 pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
                Sections
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="btn-spring inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/20 text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between rounded-lg border border-line/10 px-3 py-2.5 font-mono text-xs font-medium text-ink hover:bg-subtle"
                  >
                    <span>{item.label}</span>
                    <span className="text-muted">0{idx + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
