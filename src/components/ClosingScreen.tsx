import { useState } from 'react';
import { Check, Copy, Heart, RotateCcw, Send } from 'lucide-react';
import GoldDust from './GoldDust';

type Props = {
  onReplay: () => void;
};

export default function ClosingScreen({ onReplay }: Props) {
  const [copied, setCopied] = useState(false);

  const shareUrl = () => {
    if (typeof window === 'undefined') return '';
    if (window.location.hostname.includes('localhost') || window.location.hostname === '') {
      return window.location.origin;
    }
    return window.location.origin + window.location.pathname;
  };

  const message =
    'Wishing you a spectacular New Year! Open this little surprise: Happy New Year 2027!';

  const onWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${message} ${shareUrl()}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
    } catch {
      const el = document.createElement('textarea');
      el.value = shareUrl();
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6">
      <GoldDust density={0.7} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/5 blur-3xl"
      />

      <main className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <p className="animate-fade-in text-[11px] uppercase tracking-widest2 text-gold-400/80 sm:text-xs">
          The 2027 Experience
        </p>

        <h1
          className="animate-rise-in mt-8 font-serif text-4xl font-medium leading-[1.2] text-gold-100 sm:text-5xl md:text-6xl"
          style={{ animationDelay: '0.2s' }}
        >
          May your year be{' '}
          <span className="gold-text italic">extraordinary.</span>
        </h1>

        <p
          className="animate-rise-in mt-6 max-w-sm text-base font-light leading-relaxed text-gold-100/60 sm:text-lg"
          style={{ animationDelay: '0.5s' }}
        >
          Spread the happiness. Share the surprise.
        </p>

        <div
          className="animate-rise-in mt-10 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center"
          style={{ animationDelay: '0.8s' }}
        >
          <button
            onClick={onWhatsApp}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-obsidian-950 shadow-[0_0_30px_rgba(214,180,106,0.35)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(214,180,106,0.55)] sm:w-auto"
          >
            <Send className="h-4 w-4" strokeWidth={1.5} />
            Share on WhatsApp
          </button>

          <button
            onClick={onCopy}
            className="flex w-full items-center justify-center gap-3 rounded-full border border-gold-400/30 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-gold-200 transition-all duration-300 hover:border-gold-400/70 hover:bg-gold-400/10 sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-gold-300" strokeWidth={1.5} />
                Link copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={1.5} />
                Copy link
              </>
            )}
          </button>
        </div>

        <button
          onClick={onReplay}
          className="animate-rise-in group mt-8 flex items-center gap-3 rounded-full border border-gold-400/25 px-7 py-3 text-xs font-medium uppercase tracking-[0.25em] text-gold-300 transition-all duration-300 hover:border-gold-400/60 hover:bg-gold-400/10 hover:text-gold-100"
          style={{ animationDelay: '1s' }}
        >
          <RotateCcw
            className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180"
            strokeWidth={1.5}
          />
          Experience Again
        </button>

        <div
          className="animate-fade-in mt-14 flex flex-col items-center gap-2"
          style={{ animationDelay: '1.2s' }}
        >
          <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
          <p className="flex items-center gap-2 pt-2 text-xs font-light uppercase tracking-[0.25em] text-gold-100/40">
            Created with <Heart className="h-3 w-3 text-gold-400" strokeWidth={1.5} /> by Ishant Singh
          </p>
        </div>
      </main>
    </div>
  );
}
