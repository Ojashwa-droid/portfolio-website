import { useEffect, useState } from 'react';
import { getActiveSeason, getSeasonById } from './index';
import type { Season } from './types';

const STORAGE_KEY = 'portfolio-snow';

export function useSeason() {
  const [activeSeason] = useState<Season | null>(() => {
    if (typeof window === 'undefined') return null;

    const params = new URLSearchParams(window.location.search);
    const requestedSeason = params.get('season');
    const season =
      requestedSeason !== null
        ? getSeasonById(requestedSeason)
        : params.get('snow') === 'preview'
          ? getSeasonById('winter')
          : getActiveSeason();

    if (!season) return null;
    if (season.requiresCanvas && typeof window.CanvasRenderingContext2D === 'undefined') return null;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

    return season;
  });
  const [enabled, setEnabled] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors in private mode.
    }
  }, [enabled]);

  return { activeSeason, enabled, toggle: () => setEnabled((prev) => !prev) };
}
