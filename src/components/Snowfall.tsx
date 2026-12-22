import { useEffect, useRef } from 'react';

// Flake colours per surface. A surface is marked with data-snow="dark" or "light";
// anything unmarked follows the site theme.
const ON_DARK = '#eef6ff';
const ON_LIGHT = '#9dbbd6';

const BIN = 6; // px width of one column of settled snow
const MAX_DEPTH = 15; // px, at the top of the tallest mound
const EDGE_INSET = 10; // keeps snow off rounded corners
const CURSOR_RADIUS = 100;
const AMBIENT_PER_SECOND = 14; // extra settling so piles show up within seconds
const MAX_DEBRIS = 80;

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
  const r = 1 + Math.random() * 2.2;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r,
    fall: 0.25 + r * 0.22,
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

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    const piles = new Map<Element, { depth: Float32Array; limit: Float32Array }>();
    const pointer = { x: -999, y: -999, dx: 0, dy: 0 };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const newWidth = document.documentElement.clientWidth;
      const widthChanged = newWidth !== width;
      width = newWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Mobile address bars change only the height, so keep the flakes then.
      if (widthChanged) {
        const count = width < 768 ? 50 : 120;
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

    let frame = 0;
    let last = performance.now();
    let ambient = 0;
    let lastScrollY = window.scrollY;

    const draw = (now: number) => {
      const step = Math.min(3, (now - last) / 16.67);
      last = now;
      context.clearRect(0, 0, width, height);

      // The canvas is fixed to the screen, so move the flakes with the page on scroll.
      const scrolled = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (scrolled !== 0) {
        const span = height + 10;
        for (const flake of flakes) {
          // Wrap flakes that leave the screen to the other edge, so it never runs empty.
          flake.y = ((((flake.y - scrolled + 5) % span) + span) % span) - 5;
        }
      }

      const isDark = document.documentElement.classList.contains('dark');
      const themeColor = isDark ? ON_DARK : ON_LIGHT;
      const header = document.querySelector('header')?.getBoundingClientRect();
      const headerBottom = header?.bottom ?? 0;
      const surfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-snow]'), (el) => ({
        rect: el.getBoundingClientRect(),
        color: el.dataset.snow === 'dark' ? ON_DARK : ON_LIGHT,
      }));
      const hero = document.getElementById('top')?.getBoundingClientRect();

      // Innermost surface wins: nested elements come later in document order.
      const colorAt = (x: number, y: number) => {
        if (y <= headerBottom) return themeColor;
        for (let i = surfaces.length - 1; i >= 0; i -= 1) {
          if (contains(surfaces[i].rect, x, y)) return surfaces[i].color;
        }
        return themeColor;
      };

      const ledges = Array.from(document.querySelectorAll('[data-snow-ledge]'), (el) => {
        const rect = el.getBoundingClientRect();
        const bins = Math.max(0, Math.floor((rect.width - EDGE_INSET * 2) / BIN));
        let pile = piles.get(el);
        if (!pile || pile.depth.length !== bins) {
          pile = { depth: new Float32Array(bins), limit: createLimits(bins) };
          piles.set(el, pile);
        }
        return {
          rect,
          pile: pile.depth,
          limit: pile.limit,
          visible: rect.top > headerBottom + MAX_DEPTH && rect.top < height,
        };
      }).filter((ledge) => ledge.visible && ledge.pile.length > 0);

      const deposit = (pile: Float32Array, limit: Float32Array, bin: number, amount: number) => {
        for (let offset = -2; offset <= 2; offset += 1) {
          const i = bin + offset;
          if (i < 0 || i >= pile.length) continue;
          pile[i] = Math.min(limit[i], pile[i] + amount * (1 - Math.abs(offset) / 3));
        }
      };

      ambient += (AMBIENT_PER_SECOND * step) / 60;
      while (ambient >= 1) {
        ambient -= 1;
        const ledge = ledges[Math.floor(Math.random() * ledges.length)];
        if (ledge)
          deposit(ledge.pile, ledge.limit, Math.floor(Math.random() * ledge.pile.length), 1.2);
      }

      const speed = Math.min(40, Math.hypot(pointer.dx, pointer.dy));
      const debris: Flake[] = [];

      // Settled snow, and sweeping it off with the cursor.
      for (const { rect, pile } of ledges) {
        const left = rect.left + EDGE_INSET;
        context.fillStyle = colorAt(rect.left + rect.width / 2, rect.top - 2);
        context.globalAlpha = 0.95;
        context.beginPath();
        context.moveTo(left, rect.top + 1);
        for (let i = 0; i < pile.length; i += 1) {
          const x = left + i * BIN + BIN / 2;
          if (speed > 1 && pile[i] > 1 && Math.hypot(x - pointer.x, rect.top - pointer.y) < 26) {
            if (Math.random() < 0.5) {
              debris.push({
                x,
                y: rect.top - pile[i],
                r: 1 + Math.random() * 1.6,
                fall: 1.2,
                phase: Math.random() * 6,
                vx: pointer.dx * 0.15 + (Math.random() - 0.5) * 2,
                vy: -1 - Math.random() * 2,
                debris: true,
              });
            }
            pile[i] = 0;
          }
          // Curve through the midpoints so the surface has no sharp corners.
          const next = i + 1 < pile.length ? pile[i + 1] : 0;
          context.quadraticCurveTo(
            x,
            rect.top + 1 - pile[i],
            x + BIN / 2,
            rect.top + 1 - (pile[i] + next) / 2
          );
        }
        context.lineTo(left + pile.length * BIN, rect.top + 1);
        context.closePath();
        context.fill();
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
        for (const { rect, pile, limit } of ledges) {
          if (previousY < rect.top && flake.y >= rect.top && !flake.debris) {
            const bin = Math.floor((flake.x - rect.left - EDGE_INSET) / BIN);
            if (bin >= 0 && bin < pile.length) {
              deposit(pile, limit, bin, flake.r);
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
        // Full strength in the hero, lighter below so content stays readable.
        context.globalAlpha = hero && contains(hero, flake.x, flake.y) ? 0.9 : 0.6;
        context.fillStyle = colorAt(flake.x, flake.y);
        context.beginPath();
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fill();
      }

      pointer.dx *= 0.6;
      pointer.dy *= 0.6;
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', leave, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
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
