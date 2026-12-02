import React, { useEffect, useRef, useState } from 'react';
import { ThemeMode } from '../types/gallery';

interface StrokeTiming {
  ref: React.RefObject<SVGPathElement | null>;
  start: number;
  duration: number;
}

interface PreloaderProps {
  theme: ThemeMode;
}

export const Preloader: React.FC<PreloaderProps> = ({ theme }) => {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);
  const [showTitle, setShowTitle] = useState(false);

  const leadLineRef = useRef<SVGPathElement | null>(null);
  const sigCrossbarRef = useRef<SVGPathElement | null>(null);
  const sigTStemRef = useRef<SVGPathElement | null>(null);
  const sigShortTRef = useRef<SVGPathElement | null>(null);
  const sigHRef = useRef<SVGPathElement | null>(null);
  const sigERef = useRef<SVGPathElement | null>(null);
  const sigLoopRef = useRef<SVGPathElement | null>(null);
  const sigTailRef = useRef<SVGPathElement | null>(null);

  const brushUnderlineRef = useRef<SVGPathElement | null>(null);

  const isDark = theme === 'dark';
  const inkColor = isDark ? '#FFFFFF' : '#161412';
  const accentColor = isDark ? '#C94A4D' : '#8B2628';

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHidden(true);
      return;
    }

    const strokes: StrokeTiming[] = [
      { ref: sigCrossbarRef, start: 340, duration: 420 },
      { ref: sigTStemRef, start: 720, duration: 300 },
      { ref: sigShortTRef, start: 980, duration: 200 },
      { ref: sigHRef, start: 1140, duration: 340 },
      { ref: sigERef, start: 1440, duration: 340 },
      { ref: sigLoopRef, start: 1740, duration: 500 },
      { ref: sigTailRef, start: 2200, duration: 340 },
    ];

    const leadLine = leadLineRef.current;
    const lenLead = leadLine ? leadLine.getTotalLength() : 80;
    if (leadLine) {
      leadLine.style.strokeDasharray = `${lenLead}`;
      leadLine.style.strokeDashoffset = `${lenLead}`;
    }

    const strokeLengths = strokes.map((s) => {
      const el = s.ref.current;
      const len = el ? el.getTotalLength() : 100;
      if (el) {
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      }
      return len;
    });

    const brushUnderline = brushUnderlineRef.current;
    const lenBrush = brushUnderline ? brushUnderline.getTotalLength() : 200;
    if (brushUnderline) {
      brushUnderline.style.strokeDasharray = `${lenBrush}`;
      brushUnderline.style.strokeDashoffset = `${lenBrush}`;
    }

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const start = performance.now();
    let titleShown = false;
    let rafId = 0;
    let timerId: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;

      // 1. Lead-in white (dark mode) or black (light mode) line draws from left into signature start, then fades softly
      if (leadLine) {
        const pIn = Math.min(1, Math.max(0, elapsed / 380));
        leadLine.style.strokeDashoffset = `${lenLead * (1 - easeOutCubic(pIn))}`;
        if (elapsed > 680) {
          const fadeOut = Math.min(1, (elapsed - 680) / 620);
          leadLine.style.opacity = String(0.95 * (1 - fadeOut));
        } else {
          leadLine.style.opacity = '0.95';
        }
      }

      // 2. Signature strokes trace out sequentially (~2.54s)
      strokes.forEach((s, idx) => {
        const el = s.ref.current;
        if (!el) return;
        const raw = Math.min(1, Math.max(0, (elapsed - s.start) / s.duration));
        const eased = easeOutCubic(raw);
        el.style.strokeDashoffset = `${strokeLengths[idx] * (1 - eased)}`;
      });

      // 3. Subtle bordeaux brush stroke sweeps beneath as signature finishes
      if (brushUnderline) {
        const pBrush = Math.min(1, Math.max(0, (elapsed - 1650) / 870));
        brushUnderline.style.strokeDashoffset = `${lenBrush * (1 - easeInOut(pBrush))}`;
      }

      if (!titleShown && elapsed > 1700) {
        titleShown = true;
        setShowTitle(true);
      }

      // Total duration: 2650ms active + 350ms fade = 3.0 seconds
      if (elapsed < 2650) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        timerId = window.setTimeout(() => setHidden(true), 350);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 transition-opacity duration-350 ${
        isDark ? 'bg-[#151413]' : 'bg-[#FAF7F2]'
      } ${fading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <svg
        className="h-auto w-[360px] max-w-[86vw] overflow-visible"
        viewBox="0 0 380 172"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="loader-tex" x="-10%" y="-25%" width="120%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04 0.095"
              numOctaves={3}
              seed={6}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={3.5}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Subtle bordeaux painterly underline beneath signature */}
        <g filter="url(#loader-tex)">
          <path
            ref={brushUnderlineRef}
            d="M 102 154 C 164 149, 226 147, 282 151"
            stroke={accentColor}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.78"
            fill="none"
          />
        </g>

        {/* Lead-in line from which the signature emerges (bright white in dark mode, deep black in light mode) */}
        <path
          ref={leadLineRef}
          d="M 38 116 Q 76 116 113 116"
          stroke={inkColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />

        {/* Artist signature strokes (Tóth E. Dóra) */}
        <g
          stroke={inkColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Long diagonal crossbar of T */}
          <path
            ref={sigCrossbarRef}
            d="M 113 116 Q 182 67 252 21"
            strokeWidth="2.3"
          />
          {/* Vertical stem of T */}
          <path
            ref={sigTStemRef}
            d="M 163 82 Q 158 112 154 143"
            strokeWidth="2.1"
          />
          {/* Short 't' stem */}
          <path
            ref={sigShortTRef}
            d="M 167 91 L 163 129"
            strokeWidth="1.9"
          />
          {/* 'h' stem, arch, and rising flourish */}
          <path
            ref={sigHRef}
            d="M 175 88 L 168 128 C 171 119, 175 114, 177 115 C 179 116, 177 123, 177 126 C 186 117, 197 107, 208 96"
            strokeWidth="1.95"
          />
          {/* Script 'E' */}
          <path
            ref={sigERef}
            d="M 208 67 C 199 68, 194 76, 195 83 C 196 86, 201 86, 203 87 C 197 92, 185 107, 173 127"
            strokeWidth="2"
          />
          {/* Sweeping diagonal loop */}
          <path
            ref={sigLoopRef}
            d="M 161 142 C 182 121, 212 96, 235 78 C 216 95, 195 112, 178 128 C 202 108, 229 88, 245 81 C 253 78, 252 88, 246 95 C 234 107, 212 119, 196 127"
            strokeWidth="1.95"
          />
          {/* Trailing 'or' flourish */}
          <path
            ref={sigTailRef}
            d="M 229 111 C 223 111, 218 117, 221 121 C 224 124, 231 120, 233 114 C 234 111, 230 110, 229 111 C 234 108, 240 105, 243 106 C 245 107, 237 115, 236 118 C 236 120, 250 118, 267 116"
            strokeWidth="1.95"
          />
        </g>
      </svg>

      <div
        className={`mt-2 font-serif-display text-[29px] font-medium tracking-[0.04em] transition-opacity duration-500 ${
          isDark ? 'text-[#D46A6C]' : 'text-[#8B2628]'
        } ${showTitle ? 'opacity-100' : 'opacity-0'}`}
      >
        Dora’s Art Gallery
      </div>
      <div
        className={`mt-1 text-[11px] uppercase tracking-[0.2em] transition-opacity delay-100 duration-500 ${
          isDark ? 'text-[#BEB6AC]' : 'text-[#5C554E]'
        } ${showTitle ? 'opacity-100' : 'opacity-0'}`}
      >
        Hódmezővásárhely
      </div>
    </div>
  );
};
