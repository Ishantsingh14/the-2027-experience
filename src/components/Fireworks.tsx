import { useEffect, useRef } from 'react';

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
};

type Rocket = {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  fuse: number;
};

type Props = {
  /** Total show duration in ms. */
  duration?: number;
};

const GOLD_BASE = 42; // hue for champagne gold
const GRAVITY = 0.045;
const BURST_COUNT_CAP = 70;

export default function Fireworks({ duration = 3000 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Play the supplied fireworks sound when the fireworks scene begins.
    // Playback is initiated after the visitor has pressed Continue / Skip.
    const fireworksAudio = new Audio('/sounds/fireworks.mp3');
    fireworksAudio.volume = 0.65;
    fireworksAudio.play().catch(() => {
      // Keep the visual fireworks working if the browser blocks audio.
    });
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const start = performance.now();
    let raf = 0;

    const launch = (n: number) => {
      for (let i = 0; i < n; i++) {
        rockets.push({
          x: w * (0.15 + Math.random() * 0.7),
          y: h + 6,
          vy: -(h * (0.011 + Math.random() * 0.004)),
          targetY: h * (0.2 + Math.random() * 0.35),
          fuse: 0,
        });
      }
    };

    const burst = (x: number, y: number) => {
      const count = Math.floor(BURST_COUNT_CAP * (0.6 + Math.random() * 0.4));
      const hueShift = Math.random() * 14 - 7;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 2.6;
        const life = 55 + Math.random() * 45;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          size: Math.random() * 1.8 + 0.7,
          hue: GOLD_BASE + hueShift + Math.random() * 10,
        });
      }
    };

    launch(3);
    const timers: number[] = [];
    timers.push(window.setTimeout(() => launch(3), 500));
    timers.push(window.setTimeout(() => launch(3), 1100));
    timers.push(window.setTimeout(() => launch(4), 1800));
    const endTimer = window.setTimeout(() => cancelAnimationFrame(raf), duration);

    const tick = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(250, 245, 234, 0.9)';
        ctx.fill();
        if (r.y <= r.targetY) {
          burst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + GRAVITY;
        s.life -= 1;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const fade = s.life / s.maxLife;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * fade, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 70%, 68%, ${fade})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const onResize = resize;
    window.addEventListener('resize', onResize);

    return () => {
      fireworksAudio.pause();
      fireworksAudio.currentTime = 0;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      clearTimeout(endTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [duration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}
