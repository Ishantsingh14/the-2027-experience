import { useEffect, useState } from 'react';
import { Smile, Star, HeartHandshake, Sunrise } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import GoldDust from './GoldDust';
import Fireworks from './Fireworks';

type Phase = 'countdown' | 'reveal' | 'blessings';

type Blessing = {
  title: string;
  lines: string;
  icon: LucideIcon;
  /** Soft radial glow placement, varied per scene. */
  glow: React.CSSProperties;
};

const BLESSINGS: Blessing[] = [
  {
    title: 'Happiness',
    lines: 'May your days be filled with happiness, your heart with peace, and your life with beautiful moments.',
    icon: Smile,
    glow: { left: '50%', top: '38%', background: 'rgba(214, 180, 106, 0.07)' },
  },
  {
    title: 'Success',
    lines: 'May 2027 bring new opportunities, great achievements, and the courage to fulfil your dreams.',
    icon: Star,
    glow: { left: '30%', top: '60%', background: 'rgba(214, 180, 106, 0.06)' },
  },
  {
    title: 'Health & Peace',
    lines: 'May you and your loved ones enjoy good health, endless happiness, and peace throughout the year.',
    icon: HeartHandshake,
    glow: { left: '70%', top: '55%', background: 'rgba(214, 180, 106, 0.06)' },
  },
  {
    title: 'New Beginnings',
    lines: "May every new beginning bring you closer to the life you've always dreamed of.",
    icon: Sunrise,
    glow: { left: '50%', top: '65%', background: 'rgba(214, 180, 106, 0.07)' },
  },
];

// Per-blessing scene timing (ms): fade in, hold to read, fade out fully, brief pause.
const HOLD_MS = 2600;
const OUT_MS = 2600;
const ADVANCE_MS = 3500;

type Props = {
  name: string | null;
  onFinish: () => void;
};

export default function RevealScreen({ name, onFinish }: Props) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [headingLeaving, setHeadingLeaving] = useState(false);
  const [blessingIndex, setBlessingIndex] = useState(0);
  const [blessingLeaving, setBlessingLeaving] = useState(false);
  const [countdown, setCountdown] = useState(3);

  // Countdown: 3 .. 2 .. 1, then the reveal.
  useEffect(() => {
    if (phase !== 'countdown') return;
    if (countdown <= 0) {
      setPhase('reveal');
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 900);
    return () => clearTimeout(t);
  }, [phase, countdown]);

  // Reveal: fireworks play, the heading holds prominent, then fades away
  // completely before any blessing appears.
  useEffect(() => {
    if (phase !== 'reveal') return;
    const outAt = window.setTimeout(() => setHeadingLeaving(true), 3600);
    const nextAt = window.setTimeout(() => setPhase('blessings'), 4600);
    return () => {
      clearTimeout(outAt);
      clearTimeout(nextAt);
    };
  }, [phase]);

  // Blessings: each scene fades in, holds, fades out fully (and unmounts),
  // then the next one begins from a clean, empty stage.
  useEffect(() => {
    if (phase !== 'blessings') return;

    if (blessingIndex >= BLESSINGS.length) {
      const t = window.setTimeout(onFinish, 1000);
      return () => clearTimeout(t);
    }

    setBlessingLeaving(false);
    const outAt = window.setTimeout(() => setBlessingLeaving(true), OUT_MS);
    const nextAt = window.setTimeout(() => setBlessingIndex((i) => i + 1), ADVANCE_MS);

    return () => {
      clearTimeout(outAt);
      clearTimeout(nextAt);
    };
  }, [phase, blessingIndex, onFinish]);

  const blessing = BLESSINGS[blessingIndex];
  const showBlessing = phase === 'blessings' && blessing !== undefined;
  const showHeading = phase === 'reveal' || phase === 'blessings';

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-obsidian-950 px-6">
      <GoldDust density={1.4} />

      {phase === 'reveal' && <Fireworks duration={3000} />}

      {phase === 'countdown' && (
        <div className="animate-fade-in relative z-30 flex flex-col items-center">
          <p className="text-[11px] uppercase tracking-widest2 text-gold-400/70">Get ready</p>
          <span
            key={countdown}
            className="animate-glow mt-4 font-serif text-[22vw] font-medium leading-none text-gold-300 sm:text-9xl"
          >
            {countdown}
          </span>
        </div>
      )}

      {showHeading && (
        <div
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-all duration-1000 ease-in ${
            headingLeaving ? 'pointer-events-none -translate-y-6 scale-[0.98] opacity-0' : 'opacity-100'
          }`}
        >
          <p
            className={`animate-fade-in text-[11px] uppercase tracking-widest2 text-gold-400/80 sm:text-xs ${
              phase === 'reveal' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {name ? `For you, ${name}` : 'For you and everyone you love'}
          </p>

          <h1 className="animate-glow mt-6 font-serif text-[11vw] font-medium leading-[1.05] text-gold-100 sm:text-7xl md:text-8xl">
            <span className="block animate-rise-in">Happy New Year{name ? `, ${name}` : ''}</span>
            <span className="gold-text mt-2 block animate-rise-in italic" style={{ animationDelay: '0.35s' }}>
              2027!
            </span>
          </h1>
        </div>
      )}

      {showBlessing && (
        <div
          key={blessingIndex}
          aria-hidden="true"
          className="pointer-events-none absolute h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-1000"
          style={{
            ...blessing.glow,
            left: blessing.glow.left,
            top: blessing.glow.top,
            opacity: blessingLeaving ? 0 : 1,
          }}
        />
      )}

      {showBlessing && (
        <div
          key={`scene-${blessingIndex}`}
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-8 text-center transition-all duration-[900ms] ease-in-out ${
            blessingLeaving ? 'pointer-events-none scale-[1.02] opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center animate-scene-in">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/30 bg-obsidian-800/50 backdrop-blur-sm sm:h-20 sm:w-20"
            >
              {(() => {
                const Icon = blessing.icon;
                return <Icon className="h-7 w-7 text-gold-300 sm:h-9 sm:w-9" strokeWidth={1.25} />;
              })()}
            </div>

            <div aria-hidden="true" className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400/70" />
              <span className="text-[10px] uppercase tracking-widest2 text-gold-400 sm:text-[11px]">
                Blessing {blessingIndex + 1} of {BLESSINGS.length}
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400/70" />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-medium tracking-wide text-gold-200 sm:text-4xl md:text-5xl">
              {blessing.title}
            </h2>
            <p className="mt-5 max-w-md text-base font-light leading-relaxed text-gold-100/75 sm:text-lg md:max-w-lg">
              {blessing.lines}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
