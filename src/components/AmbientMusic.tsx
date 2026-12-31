import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

type Props = {
  /** Set true once the visitor has interacted (Continue / Surprise Me). */
  playSignal: boolean;
};

const TARGET_VOLUME = 0.45;

export default function AmbientMusic({ playSignal }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number>(0);
  const [muted, setMuted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!playSignal) return;

    let disposed = false;
    const audio = new Audio('/music/ambience.mp3');
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'auto';
    audioRef.current = audio;

    const startFade = () => {
      cancelAnimationFrame(fadeRef.current);
      const step = () => {
        const a = audioRef.current;
        if (!a || disposed) return;
        if (a.muted) {
          // Keep the target while muted so unmuting restores it cleanly.
          fadeRef.current = requestAnimationFrame(step);
          return;
        }
        if (a.volume + 0.02 >= TARGET_VOLUME) {
          a.volume = TARGET_VOLUME;
          return;
        }
        a.volume = Math.min(TARGET_VOLUME, a.volume + 0.02);
        fadeRef.current = requestAnimationFrame(step);
      };
      fadeRef.current = requestAnimationFrame(step);
    };

    const tryPlay = () => {
      if (disposed) return;
      audio
        .play()
        .then(() => {
          if (disposed) return;
          setVisible(true);
          startFade();
        })
        .catch((err: DOMException) => {
          if (disposed) return;
          if (err.name === 'NotAllowedError') {
            // Autoplay blocked: the initial tap already happened, so try once
            // more on the very next interaction anywhere on the page.
            const resume = () => {
              window.removeEventListener('pointerdown', resume);
              window.removeEventListener('keydown', resume);
              tryPlay();
            };
            window.addEventListener('pointerdown', resume, { once: false });
            window.addEventListener('keydown', resume, { once: false });
          } else {
            // Missing file or another hard failure: hide the control quietly.
            setUnavailable(true);
          }
        });
    };

    tryPlay();

    return () => {
      disposed = true;
      cancelAnimationFrame(fadeRef.current);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [playSignal]);

  if (unavailable) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
    setVisible(true);
  };

  if (!visible) return null;

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'Unmute background music' : 'Mute background music'}
      className="group fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/30 bg-obsidian-900/60 text-gold-300 backdrop-blur-md transition-all duration-300 hover:border-gold-400/70 hover:text-gold-100 sm:right-6 sm:top-6"
    >
      {muted ? (
        <VolumeX className="h-4 w-4" strokeWidth={1.5} />
      ) : (
        <Music className="h-4 w-4" strokeWidth={1.5} />
      )}
      <span className="pointer-events-none absolute -bottom-8 right-0 whitespace-nowrap text-[10px] uppercase tracking-widest2 text-gold-300/0 transition-colors duration-300 group-hover:text-gold-300/90">
        {muted ? 'Play music' : 'Mute'}
      </span>
    </button>
  );
}
