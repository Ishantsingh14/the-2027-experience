import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import GoldDust from './GoldDust';

type Props = {
  onProceed: (name: string | null) => void;
};

export default function WelcomeScreen({ onProceed }: Props) {
  const [name, setName] = useState('');
  const [leaving, setLeaving] = useState(false);

  const go = (withName: string | null) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => onProceed(withName && withName.trim() ? withName.trim() : null), 650);
  };

  return (
    <div
      className={`relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 transition-opacity duration-700 ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <GoldDust />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/5 blur-3xl"
      />

      <main className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <p className="animate-fade-in text-[11px] font-light uppercase tracking-widest2 text-gold-400/80 sm:text-xs">
          The 2027 Experience
        </p>

        <h1
          className="animate-rise-in mt-8 font-serif text-4xl font-medium leading-[1.15] text-gold-100 sm:text-5xl md:text-6xl"
          style={{ animationDelay: '0.25s' }}
        >
          Your New Year Moment
          <br />
          <span className="gold-text italic">Starts Here.</span>
        </h1>

        <p
          className="animate-rise-in mt-6 max-w-md text-base font-light leading-relaxed text-gold-100/60 sm:text-lg"
          style={{ animationDelay: '0.55s' }}
        >
          A little happiness, a little magic, and a fresh beginning.
        </p>

        <div
          className="animate-rise-in mt-12 flex w-full flex-col items-center gap-5"
          style={{ animationDelay: '0.85s' }}
        >
          <input
            type="text"
            value={name}
            maxLength={30}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && go(name)}
            placeholder="Your name (optional)"
            aria-label="Your name, optional"
            className="h-12 w-full max-w-xs rounded-full border border-gold-400/25 bg-obsidian-800/60 px-6 text-center text-base text-gold-100 placeholder:text-gold-100/30 backdrop-blur-sm transition-colors duration-300 focus:border-gold-400/60 focus:bg-obsidian-800/80"
          />

          <button
            onClick={() => go(name)}
            className="group relative flex h-13 w-full max-w-xs items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-obsidian-950 shadow-[0_0_30px_rgba(214,180,106,0.35)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(214,180,106,0.55)]"
          >
            Continue
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </button>

          <button
            onClick={() => go(null)}
            className="flex items-center gap-2 py-2 text-xs uppercase tracking-widest2 text-gold-100/45 transition-colors duration-300 hover:text-gold-300"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
            Skip → Surprise Me
          </button>
        </div>

        <p
          className="animate-fade-in mt-14 text-[10px] font-light uppercase tracking-[0.25em] text-gold-100/25"
          style={{ animationDelay: '1.2s' }}
        >
          One link · A million smiles
        </p>
      </main>
    </div>
  );
}
