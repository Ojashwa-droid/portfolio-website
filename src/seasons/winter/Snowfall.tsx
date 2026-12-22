import { useEffect, useRef } from 'react';
import {
  AMBIENT_PER_SECOND,
  BIN,
  CURSOR_RADIUS,
  DEBRIS_RADIUS_MAX,
  DEBRIS_RADIUS_MIN,
  EDGE_INSET,
  FLAKE_COUNTS,
  FLAKE_FALL_BASE,
  FLAKE_FALL_PER_RADIUS,
  FLAKE_OPACITY_DEFAULT,
  FLAKE_OPACITY_HERO,
  FLAKE_RADIUS_MAX,
  FLAKE_RADIUS_MIN,
  MAX_DEBRIS,
  MAX_DEPTH,
  MAX_PIXEL_RATIO,
  ON_DARK,
  ON_LIGHT,
  PILL_EDGE_INSET,
} from './config';

// Flake colours use data-season-surface="dark" or "light"; unmarked surfaces
// follow the site theme.

interface Flake {
  x: number;
  y: number;
  r: number;
  fall: number;
  phase: number;
  vx: number;
  vy: number;
  debris?: boolean;
}

function createFlake(width: number, height: number): Flake {
  const r = FLAKE_RADIUS_MIN + Math.random() * (FLAKE_RADIUS_MAX - FLAKE_RADIUS_MIN);
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r,
    fall: FLAKE_FALL_BASE + r * FLAKE_FALL_PER_RADIUS,
    phase: Math.random() * Math.PI * 2,
    vx: 0,
    vy: 0,
  };
}

// Highest each column can get: a few overlapping waves with random offsets,
// so every card grows its own uneven, rounded mounds instead of a flat strip.
function createLimits(bins: number) {
  const a = Math.random() * Math.PI * 2;
  const b = Math.random() * Math.PI * 2;
  const c = Math.random() * Math.PI * 2;
  return Float32Array.from({ length: bins }, (_, i) => {
    const x = i * BIN;
    const wave =
      0.55 + 0.25 * Math.sin(x / 37 + a) + 0.15 * Math.sin(x / 17 + b) + 0.05 * Math.sin(x / 7 + c);
    const taper = Math.min(1, Math.sqrt((Math.min(i, bins - 1 - i) + 0.5) / 5));
    return MAX_DEPTH * wave * taper;
  });
}

const contains = (rect: DOMRect, x: number, y: number) =>
  x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

interface Ledge {
  element: HTMLElement;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  rect: DOMRect;
  pile: Float32Array;
  limit: Float32Array;
  edgeInset: number;
  visible: boolean;
  color: string;
  dirty: boolean;
  documentLeft: number | null;
  documentTop: number | null;
  cssWidth: number | null;
  ratio: number;
}

const PILE_CANVAS_HEIGHT = MAX_DEPTH + 2;

function createLedge(element: HTMLElement): Ledge | null {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;

  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.position = 'absolute';
  canvas.style.zIndex = '39';
  canvas.style.pointerEvents = 'none';
  canvas.style.display = 'none';
  document.body.appendChild(canvas);

  return {
    element,
    canvas,
    context,
    rect: element.getBoundingClientRect(),
    pile: new Float32Array(0),
    limit: new Float32Array(0),
    edgeInset: element.dataset.seasonLedge === 'pill' ? PILL_EDGE_INSET : EDGE_INSET,
    visible: false,
    color: '',
    dirty: true,
    documentLeft: null,
    documentTop: null,
    cssWidth: null,
    ratio: 0,
  };
}

function updateLedgeCanvas(ledge: Ledge, rect: DOMRect, ratio: number) {
  const left = rect.left + window.scrollX;
  const top = rect.top + window.scrollY - MAX_DEPTH;
  if (ledge.documentLeft === null || Math.abs(left - ledge.documentLeft) > 0.01) {
    ledge.canvas.style.left = `${left}px`;
    ledge.documentLeft = left;
  }
  if (ledge.documentTop === null || Math.abs(top - ledge.documentTop) > 0.01) {
    ledge.canvas.style.top = `${top}px`;
    ledge.documentTop = top;
  }
  if (ledge.cssWidth === null || Math.abs(rect.width - ledge.cssWidth) > 0.01) {
    ledge.canvas.style.width = `${rect.width}px`;
    ledge.cssWidth = rect.width;
  }
  if (ledge.canvas.style.height !== `${PILE_CANVAS_HEIGHT}px`) {
    ledge.canvas.style.height = `${PILE_CANVAS_HEIGHT}px`;
  }

  const backingWidth = Math.round(rect.width * ratio);
  const backingHeight = Math.round(PILE_CANVAS_HEIGHT * ratio);
  const sizeChanged =
    ledge.canvas.width !== backingWidth || ledge.canvas.height !== backingHeight;
  if (sizeChanged) {
    ledge.canvas.width = backingWidth;
    ledge.canvas.height = backingHeight;
    ledge.dirty = true;
  }
  if (sizeChanged || ledge.ratio !== ratio) {
    ledge.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    ledge.ratio = ratio;
  }
}

function drawLedgePile(ledge: Ledge) {
  const { context, canvas, ratio, pile } = ledge;
  context.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);

  let hasSnow = false;
  for (const depth of pile) {
    if (depth > 0) {
      hasSnow = true;
      break;
    }
  }
  if (!hasSnow) {
    ledge.dirty = false;
    return;
  }

  context.fillStyle = ledge.color;
  context.globalAlpha = 0.95;
  context.beginPath();
  context.moveTo(ledge.edgeInset, MAX_DEPTH + 1);
  for (let i = 0; i < pile.length; i += 1) {
    const x = ledge.edgeInset + i * BIN + BIN / 2;
    const next = i + 1 < pile.length ? pile[i + 1] : 0;
    context.quadraticCurveTo(
      x,
      MAX_DEPTH + 1 - pile[i],
      x + BIN / 2,
      MAX_DEPTH + 1 - (pile[i] + next) / 2
    );
  }
  context.lineTo(ledge.edgeInset + pile.length * BIN, MAX_DEPTH + 1);
  context.closePath();
  context.fill();
  ledge.dirty = false;
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let ratio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1);
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    const ledgesByElement = new Map<HTMLElement, Ledge>();
    let ledges: Ledge[] = [];
    let surfaces: HTMLElement[] = [];
    let headerElement: HTMLElement | null = null;
    let heroElement: HTMLElement | null = null;
    const pointer = { x: -999, y: -999, dx: 0, dy: 0 };
    let cacheFrame: number | null = null;
    let cacheRefreshPending = false;
    let resizePending = false;
    let isScrolling = false;
    let scrollTimer: number | null = null;

    const refreshCache = () => {
      cacheFrame = null;
      if (isScrolling) {
        cacheRefreshPending = true;
        return;
      }
      const ledgeElements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-season-ledge]')
      );
      const ledgeSet = new Set(ledgeElements);
      for (const [element, ledge] of ledgesByElement) {
        if (!ledgeSet.has(element)) {
          ledge.canvas.remove();
          ledgesByElement.delete(element);
        }
      }
      ledges = ledgeElements.flatMap((element) => {
        let ledge = ledgesByElement.get(element);
        if (!ledge) {
          ledge = createLedge(element) ?? undefined;
          if (ledge) ledgesByElement.set(element, ledge);
        }
        return ledge ? [ledge] : [];
      });
      surfaces = Array.from(
        document.querySelectorAll<HTMLElement>('[data-season-surface]')
      );
      headerElement = document.querySelector('header');
      heroElement = document.getElementById('top');
    };
    const scheduleCacheRefresh = () => {
      if (isScrolling) {
        cacheRefreshPending = true;
        return;
      }
      if (cacheFrame === null) {
        cacheFrame = requestAnimationFrame(refreshCache);
      }
    };

    const resize = () => {
      if (isScrolling) {
        resizePending = true;
        return;
      }
      ratio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1);
      const newWidth = document.documentElement.clientWidth;
      const widthChanged = newWidth !== width;
      width = newWidth;
      height = window.innerHeight;
      const pixelWidth = Math.floor(width * ratio);
      const pixelHeight = Math.floor(height * ratio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      if (canvas.style.width !== `${width}px`) canvas.style.width = `${width}px`;
      if (canvas.style.height !== `${height}px`) canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Mobile address bars change only the height, so keep the flakes then.
      if (widthChanged) {
        const count =
          width < FLAKE_COUNTS.breakpoint ? FLAKE_COUNTS.mobile : FLAKE_COUNTS.desktop;
        flakes = Array.from({ length: count }, () => createFlake(width, height));
      }
    };

    const move = (x: number, y: number) => {
      if (pointer.x > -900) {
        pointer.dx = x - pointer.x;
        pointer.dy = y - pointer.y;
      }
      pointer.x = x;
      pointer.y = y;
    };
    const leave = () => {
      pointer.x = -999;
      pointer.y = -999;
      pointer.dx = 0;
      pointer.dy = 0;
    };
    const onMouse = (event: MouseEvent) => move(event.clientX, event.clientY);
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) move(touch.clientX, touch.clientY);
    };

    let frame: number | null = null;
    let last = performance.now();
    let ambient = 0;

    const draw = (now: number) => {
      frame = null;
      if (isScrolling) return;
      const step = Math.min(3, (now - last) / 16.67);
      last = now;
      context.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const themeColor = isDark ? ON_DARK : ON_LIGHT;
      const header = headerElement?.getBoundingClientRect();
      const headerBottom = header?.bottom ?? 0;
      const surfaceRects = surfaces.map((element) => ({
        rect: element.getBoundingClientRect(),
        color: element.dataset.seasonSurface === 'dark' ? ON_DARK : ON_LIGHT,
      }));
      const hero = heroElement?.getBoundingClientRect();

      // Innermost surface wins: nested elements come later in document order.
      const colorAt = (x: number, y: number) => {
        if (y <= headerBottom) return themeColor;
        for (let i = surfaceRects.length - 1; i >= 0; i -= 1) {
          if (contains(surfaceRects[i].rect, x, y)) return surfaceRects[i].color;
        }
        return themeColor;
      };

      const visibleLedges: Ledge[] = [];
      for (const ledge of ledges) {
        if (!ledge.element.isConnected) continue;
        const rect = ledge.element.getBoundingClientRect();
        ledge.rect = rect;
        const bins = Math.max(0, Math.floor((rect.width - ledge.edgeInset * 2) / BIN));
        if (ledge.pile.length !== bins) {
          ledge.pile = new Float32Array(bins);
          ledge.limit = createLimits(bins);
          ledge.dirty = true;
        }
        updateLedgeCanvas(ledge, rect, ratio);
        const color = colorAt(rect.left + rect.width / 2, rect.top - 2);
        if (ledge.color !== color) {
          ledge.color = color;
          ledge.dirty = true;
        }
        ledge.visible = rect.top > headerBottom + MAX_DEPTH && rect.top < height;
        const display = ledge.visible ? 'block' : 'none';
        if (ledge.canvas.style.display !== display) ledge.canvas.style.display = display;
        if (ledge.visible && ledge.pile.length > 0) visibleLedges.push(ledge);
      }

      const deposit = (ledge: Ledge, bin: number, amount: number) => {
        for (let offset = -2; offset <= 2; offset += 1) {
          const i = bin + offset;
          if (i < 0 || i >= ledge.pile.length) continue;
          const depth = Math.min(
            ledge.limit[i],
            ledge.pile[i] + amount * (1 - Math.abs(offset) / 3)
          );
          if (depth !== ledge.pile[i]) {
            ledge.pile[i] = depth;
            ledge.dirty = true;
          }
        }
      };

      ambient += (AMBIENT_PER_SECOND * step) / 60;
      while (ambient >= 1) {
        ambient -= 1;
        const ledge = visibleLedges[Math.floor(Math.random() * visibleLedges.length)];
        if (ledge)
          deposit(ledge, Math.floor(Math.random() * ledge.pile.length), 1.2);
      }

      const speed = Math.min(40, Math.hypot(pointer.dx, pointer.dy));
      const debris: Flake[] = [];

      for (const ledge of visibleLedges) {
        const { rect, pile } = ledge;
        for (let i = 0; i < pile.length; i += 1) {
          const x = rect.left + ledge.edgeInset + i * BIN + BIN / 2;
          if (speed > 1 && pile[i] > 1 && Math.hypot(x - pointer.x, rect.top - pointer.y) < 26) {
            if (Math.random() < 0.5) {
              debris.push({
                x,
                y: rect.top - pile[i],
                r: DEBRIS_RADIUS_MIN + Math.random() * (DEBRIS_RADIUS_MAX - DEBRIS_RADIUS_MIN),
                fall: 1.2,
                phase: Math.random() * 6,
                vx: pointer.dx * 0.15 + (Math.random() - 0.5) * 2,
                vy: -1 - Math.random() * 2,
                debris: true,
              });
            }
            if (pile[i] !== 0) {
              pile[i] = 0;
              ledge.dirty = true;
            }
          }
        }
      }
      for (const ledge of ledges) {
        if (ledge.dirty) drawLedgePile(ledge);
      }

      for (const flake of flakes) {
        const distX = flake.x - pointer.x;
        const distY = flake.y - pointer.y;
        const distance = Math.hypot(distX, distY);
        if (distance > 0 && distance < CURSOR_RADIUS) {
          const push = (1 - distance / CURSOR_RADIUS) * (0.25 + speed * 0.04) * step;
          flake.vx += (distX / distance) * push;
          flake.vy += (distY / distance) * push;
        }

        const previousY = flake.y;
        flake.phase += 0.015 * step;
        flake.x += (Math.sin(flake.phase) * 0.35 + flake.vx) * step;
        flake.y += (flake.fall + flake.vy) * step;
        flake.vx *= Math.pow(0.94, step);
        flake.vy *= Math.pow(0.94, step);

        if (flake.debris) flake.vy += 0.08 * step;

        let landed = false;
        for (const ledge of visibleLedges) {
          const { rect, pile } = ledge;
          if (previousY < rect.top && flake.y >= rect.top && !flake.debris) {
            const bin = Math.floor((flake.x - rect.left - ledge.edgeInset) / BIN);
            if (bin >= 0 && bin < pile.length) {
              deposit(ledge, bin, flake.r);
              landed = true;
              break;
            }
          }
        }

        if (landed || (!flake.debris && flake.y > height + 5)) {
          flake.y = -5;
          flake.x = Math.random() * width;
          flake.vx = 0;
          flake.vy = 0;
        } else if (flake.x < -5) {
          flake.x = width + 5;
        } else if (flake.x > width + 5) {
          flake.x = -5;
        }
      }

      flakes = flakes.filter((flake) => !flake.debris || flake.y <= height + 5);
      const room = MAX_DEBRIS - flakes.filter((flake) => flake.debris).length;
      flakes.push(...debris.slice(0, Math.max(0, room)));

      for (const flake of flakes) {
        // Keep flakes more visible in the hero and lighter elsewhere.
        context.globalAlpha =
          hero && contains(hero, flake.x, flake.y) ? FLAKE_OPACITY_HERO : FLAKE_OPACITY_DEFAULT;
        context.fillStyle = colorAt(flake.x, flake.y);
        context.beginPath();
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fill();
      }

      pointer.dx *= 0.6;
      pointer.dy *= 0.6;
      frame = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!isScrolling && frame === null) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const onScroll = () => {
      isScrolling = true;
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
      if (cacheFrame !== null) {
        cancelAnimationFrame(cacheFrame);
        cacheFrame = null;
        cacheRefreshPending = true;
      }
      canvas.style.opacity = '0';
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null;
        isScrolling = false;
        if (cacheRefreshPending) {
          cacheRefreshPending = false;
          refreshCache();
        }
        if (resizePending) {
          resizePending = false;
          resize();
        }
        startLoop();
        canvas.style.opacity = '1';
      }, 200);
    };

    refreshCache();
    resize();
    canvas.style.opacity = '1';
    canvas.style.transition = 'opacity 150ms ease';
    startLoop();

    const mutationObserver =
      typeof MutationObserver === 'undefined'
        ? null
        : new MutationObserver(scheduleCacheRefresh);
    mutationObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-season-ledge', 'data-season-surface', 'id'],
      childList: true,
      subtree: true,
    });
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', leave, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      if (cacheFrame !== null) cancelAnimationFrame(cacheFrame);
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      mutationObserver?.disconnect();
      for (const ledge of ledgesByElement.values()) {
        ledge.canvas.remove();
      }
      ledgesByElement.clear();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', leave);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[45]"
    />
  );
}
