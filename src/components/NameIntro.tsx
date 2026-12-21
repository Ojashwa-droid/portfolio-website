import { useEffect, useRef, useState } from 'react';

const NAME = 'OJASHWA TRIPATHI';
const CELL = 3;
const CHARACTER_DELAY = 50;
const GLYPHS: Record<string, number[]> = {
  O: [14, 17, 17, 17, 17, 17, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  A: [14, 17, 17, 31, 17, 17, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  H: [17, 17, 17, 31, 17, 17, 17],
  W: [17, 17, 17, 21, 21, 21, 10],
  T: [31, 4, 4, 4, 4, 4, 4],
  R: [30, 17, 17, 30, 20, 18, 17],
  I: [31, 4, 4, 4, 4, 4, 31],
  P: [30, 17, 17, 30, 16, 16, 16],
};

const NAME_WIDTH = (7 * 6 + 3 + 8 * 6) * CELL;
const NAME_HEIGHT = 7 * CELL;
const INTRO_DURATION = 1200;

function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  if (typeof window.CanvasRenderingContext2D === 'undefined') return false;

  try {
    return window.sessionStorage.getItem('portfolio-name-intro') === null;
  } catch {
    return false;
  }
}

export default function NameIntro() {
  const [visible, setVisible] = useState(shouldShowIntro);
  const [fading, setFading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem('portfolio-name-intro', 'seen');
    } catch {
      setVisible(false);
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) {
      setVisible(false);
      return;
    }

    const body = document.body;
    const oldOverflow = body.style.overflow;
    const oldPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `calc(${window.getComputedStyle(body).paddingRight} + ${scrollbarWidth}px)`;
    }

    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = NAME_WIDTH * ratio;
    canvas.height = NAME_HEIGHT * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.imageSmoothingEnabled = false;
    context.fillStyle = window.getComputedStyle(canvas).color;

    const startedAt = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const elapsed = now - startedAt;
      context.clearRect(0, 0, NAME_WIDTH, NAME_HEIGHT);

      let x = 0;
      let cursorX = 0;
      for (let index = 0; index < NAME.length; index += 1) {
        const character = NAME[index];
        const age = elapsed - index * CHARACTER_DELAY;
        if (age < 0) break;

        if (character !== ' ') {
          const bitmap = GLYPHS[character];
          const step = age >= CHARACTER_DELAY ? 3 : Math.floor(age / 17) + 1;
          const visibleRows = Math.ceil((bitmap.length * step) / 3);
          for (let row = 0; row < visibleRows; row += 1) {
            for (let column = 0; column < 5; column += 1) {
              if (bitmap[row] & (1 << (4 - column))) {
                context.fillRect(x + column * CELL, row * CELL, CELL, CELL);
              }
            }
          }
        }

        cursorX = x + (character === ' ' ? 2 : 5) * CELL;
        x += (character === ' ' ? 3 : 6) * CELL;
      }

      if (Math.floor(elapsed / 250) % 2 === 0) {
        context.fillRect(cursorX, 0, CELL, NAME_HEIGHT);
      }

      if (elapsed < INTRO_DURATION - 250) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    const fadeTimer = window.setTimeout(() => setFading(true), INTRO_DURATION - 250);
    const removeTimer = window.setTimeout(() => setVisible(false), INTRO_DURATION);
    let allowScrollDismiss = false;
    const scrollGuardTimer = window.setTimeout(() => {
      allowScrollDismiss = true;
    }, 150);
    const dismiss = () => setVisible(false);
    const dismissOnScroll = () => {
      if (allowScrollDismiss) dismiss();
    };

    window.addEventListener('click', dismiss);
    window.addEventListener('keydown', dismiss);
    window.addEventListener('touchstart', dismiss, { passive: true });
    window.addEventListener('wheel', dismiss, { passive: true });
    window.addEventListener('scroll', dismissOnScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(scrollGuardTimer);
      window.removeEventListener('click', dismiss);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('touchstart', dismiss);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('scroll', dismissOnScroll);
      body.style.overflow = oldOverflow;
      body.style.paddingRight = oldPadding;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      id="intro-overlay"
      className={`intro-overlay${fading ? ' is-exiting' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="intro-name" width={NAME_WIDTH} height={NAME_HEIGHT} />
      <p className="intro-subtitle">Java Backend and GenAI Engineer</p>
    </div>
  );
}
