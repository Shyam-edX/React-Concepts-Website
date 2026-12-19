import { useEffect, useState } from 'react';
import { LESSONS } from '../data/lessons';

interface WelcomeIntroProps {
  onExiting: () => void;
  onDone: () => void;
}

type Step = 'pre' | 'page1' | 'page2' | 'exit';

const PAGE_1_HOLD_MS = 2300;
const PAGE_2_HOLD_MS = 2600;
const EXIT_FADE_MS = 920;

export function WelcomeIntro({ onExiting, onDone }: WelcomeIntroProps) {
  const [step, setStep] = useState<Step>('pre');

  // Lock document scroll while the welcome screen is mounted so transforms never show a scrollbar
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Double rAF ensures the browser commits the initial blurred/shifted frame
  // so the very first entrance glides smoothly with zero snap.
  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setStep('page1');
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  useEffect(() => {
    if (step === 'pre') return;

    if (step === 'page1') {
      const id = window.setTimeout(() => setStep('page2'), PAGE_1_HOLD_MS);
      return () => window.clearTimeout(id);
    }

    if (step === 'page2') {
      const id = window.setTimeout(() => {
        onExiting();
        setStep('exit');
      }, PAGE_2_HOLD_MS);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(onDone, EXIT_FADE_MS);
    return () => window.clearTimeout(id);
  }, [step, onExiting, onDone]);

  const handleAdvance = () => {
    if (step === 'pre' || step === 'page1') {
      setStep('page2');
    } else if (step === 'page2') {
      onExiting();
      setStep('exit');
    }
  };

  const page1Class =
    step === 'pre'
      ? 'welcome-layer welcome-layer-pre'
      : step === 'page1'
        ? 'welcome-layer welcome-layer-active-immediate'
        : 'welcome-layer welcome-layer-out';

  const page2Class =
    step === 'page2'
      ? 'welcome-layer welcome-layer-active'
      : step === 'exit'
        ? 'welcome-layer welcome-layer-out'
        : 'welcome-layer welcome-layer-pre';

  const atomRotate = step === 'page2' || step === 'exit' ? 'rotate(30deg)' : 'rotate(0deg)';
  const atomOpacity = step === 'pre' ? 0 : 1;

  return (
    <div
      onClick={handleAdvance}
      className={`welcome-overlay fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6 text-center text-[var(--text)] ${
        step === 'exit' ? 'welcome-overlay-exit' : ''
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex w-full max-w-2xl flex-col items-center">
        {/* Subtle React atom mark with calm easing turn */}
        <svg
          viewBox="0 0 28 28"
          className="mb-8 h-10 w-10 text-[var(--accent)]"
          aria-hidden="true"
          style={{
            opacity: atomOpacity,
            transform: atomRotate,
            transition:
              'opacity 900ms cubic-bezier(0.16, 1, 0.3, 1), transform 1100ms cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform, opacity',
          }}
        >
          <circle cx="14" cy="14" r="2.2" fill="currentColor" />
          <ellipse
            cx="14"
            cy="14"
            rx="11"
            ry="4.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="14"
            cy="14"
            rx="11"
            ry="4.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(60 14 14)"
          />
          <ellipse
            cx="14"
            cy="14"
            rx="11"
            ry="4.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(120 14 14)"
          />
        </svg>

        {/* Both headings stay mounted in the same grid cell for a seamless overlapping cross-dissolve */}
        <div className="grid w-full place-items-center">
          <h1
            className={`col-start-1 row-start-1 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.15] ${page1Class}`}
            aria-hidden={step !== 'page1'}
          >
            Welcome to React Concepts
          </h1>
          <h1
            className={`col-start-1 row-start-1 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.15] ${page2Class}`}
            aria-hidden={step !== 'page2'}
          >
            Where You Will Learn {LESSONS.length} React Concepts
          </h1>
        </div>

        {/* Quiet 2-dot indicator */}
        <div
          className="mt-10 flex items-center gap-2"
          aria-hidden="true"
          style={{
            opacity: step === 'pre' ? 0 : 1,
            transition: 'opacity 700ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span
            className={`h-1.5 rounded-full transition-all duration-700 ease-out ${
              step === 'pre' || step === 'page1'
                ? 'w-5 bg-[var(--accent)]'
                : 'w-1.5 bg-[var(--border-strong)]'
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all duration-700 ease-out ${
              step === 'page2' || step === 'exit'
                ? 'w-5 bg-[var(--accent)]'
                : 'w-1.5 bg-[var(--border-strong)]'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
