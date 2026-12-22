import { useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-snow';

// December to February. Add ?snow=preview to the URL to test in other months.
function isSeason() {
  if (new URLSearchParams(window.location.search).get('snow') === 'preview') return true;
  return [11, 0, 1].includes(new Date().getMonth());
}

export function useSnow() {
  const [available] = useState(
    () =>
      isSeason() &&
      typeof window.CanvasRenderingContext2D !== 'undefined' &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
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

  return { available, enabled, toggle: () => setEnabled((prev) => !prev) };
}
