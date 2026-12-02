import React, { useEffect, useRef, useState } from 'react';

export const Preloader: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);
  const [showTitle, setShowTitle] = useState(false);

  const curlyRef = useRef<SVGPathElement | null>(null);
  const brushMainRef = useRef<SVGPathElement | null>(null);
  const brushCoreRef = useRef<SVGPathElement | null>(null);
  const brushBristleRef = useRef<SVGPathElement | null>(null);
  const brushToolRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHidden(true);
      return;
    }

    const curly = curlyRef.current;
    const brushMain = brushMainRef.current;
    const brushCore = brushCoreRef.current;
    const brushBristle = brushBristleRef.current;
    const brushTool = brushToolRef.current;

    const lenCurly = curly ? curly.getTotalLength() : 420;
    const lenB1 = brushMain ? brushMain.getTotalLength() : 300;
    const lenB2 = brushCore ? brushCore.getTotalLength() : 290;
    const lenB3 = brushBristle ? brushBristle.getTotalLength() : 290;

    if (curly) {
      curly.style.strokeDasharray = `${lenCurly}`;
      curly.style.strokeDashoffset = `${lenCurly}`;
    }
    if (brushMain) {
      brushMain.style.strokeDasharray = `${lenB1}`;
      brushMain.style.strokeDashoffset = `${lenB1}`;
    }
    if (brushCore) {
      brushCore.style.strokeDasharray = `${lenB2}`;
      brushCore.style.strokeDashoffset = `${lenB2}`;
    }
    if (brushBristle) {
      brushBristle.style.strokeDasharray = `${lenB3}`;
      brushBristle.style.strokeDashoffset = `${lenB3}`;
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

      const pCurly = Math.min(1, Math.max(0, elapsed / 680));
      if (curly) {
        curly.style.strokeDashoffset = `${lenCurly * (1 - easeOutCubic(pCurly))}`;
      }

      const pBrush = Math.min(1, Math.max(0, (elapsed - 460) / 1000));
      const eBrush = easeInOut(pBrush);

      if (brushMain) {
        brushMain.style.strokeDashoffset = `${lenB1 * (1 - eBrush)}`;
      }
      if (brushCore) {
        brushCore.style.strokeDashoffset = `${lenB2 * (1 - Math.min(1, eBrush * 1.02))}`;
      }
      if (brushBristle) {
        brushBristle.style.strokeDashoffset = `${lenB3 * (1 - Math.max(0, eBrush * 0.98))}`;
      }

      if (brushTool && brushMain) {
        const pt = brushMain.getPointAtLength(eBrush * lenB1);
        const ptAhead = brushMain.getPointAtLength(Math.min(lenB1, eBrush * lenB1 + 4));
        const angle = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * (180 / Math.PI);
        const lift = elapsed > 1460 ? Math.min(1, (elapsed - 1460) / 220) : 0;
        const x = pt.x + lift * 14;
        const y = pt.y - lift * 18;
        brushTool.setAttribute(
          'transform',
          `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(angle - 4 - lift * 8).toFixed(1)})`
        );
        brushTool.style.opacity = String(1 - lift);
      }

      if (!titleShown && elapsed > 920) {
        titleShown = true;
        setShowTitle(true);
      }

      if (elapsed < 1950) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        timerId = window.setTimeout(() => setHidden(true), 420);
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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--gallery-bg)] p-6 transition-opacity duration-400 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <svg
        className="h-auto w-[360px] max-w-[86vw] overflow-visible"
        viewBox="0 0 380 148"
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
              scale={4.5}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <path
          ref={curlyRef}
          d="M 28 98 C 56 58, 98 48, 92 82 C 86 112, 50 104, 74 74 C 102 40, 178 112, 246 72 C 284 50, 306 94, 348 66"
          stroke="#36312E"
          className="dark:stroke-[#BEB6AC]"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.72"
          fill="none"
        />

        <g filter="url(#loader-tex)">
          <path
            ref={brushMainRef}
            d="M 38 84 C 118 68, 224 62, 336 68"
            stroke="#8B2628"
            strokeWidth="17"
            strokeLinecap="round"
            opacity="0.92"
            fill="none"
          />
          <path
            ref={brushCoreRef}
            d="M 46 82 C 126 67, 226 63, 330 67"
            stroke="#6B1B1D"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.82"
            fill="none"
          />
          <path
            ref={brushBristleRef}
            d="M 42 91 C 124 76, 228 70, 324 74"
            stroke="#A53432"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.72"
            fill="none"
          />
        </g>

        <g ref={brushToolRef} transform="translate(38, 84)">
          <path d="M 0 0 C 2 -7, 7 -14, 15 -20 L 23 -12 C 16 -4, 8 -1, 0 0 Z" fill="#5A1416" />
          <path d="M 1 -1 C 4 -6, 9 -10, 15 -15 L 18 -11 C 12 -6, 7 -3, 1 -1 Z" fill="#8B2628" />
          <path d="M 12 -18 L 19 -11 L 23 -14 L 16 -21 Z" fill="#3B2E2A" opacity="0.55" />
          <polygon points="15,-21 22,-14 36,-27 29,-34" fill="#B69148" />
          <line x1="19" y1="-25" x2="26" y2="-18" stroke="#E7CE99" strokeWidth="1.2" />
          <line x1="24" y1="-29" x2="31" y2="-22" stroke="#6E521C" strokeWidth="1" />
          <path d="M 29 -34 L 36 -27 L 90 -78 C 94 -82, 88 -88, 83 -84 Z" fill="#2A211D" />
          <path d="M 33 -32 L 85 -81" stroke="#5E4A40" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </svg>

      <div
        className={`mt-1 font-serif-display text-[29px] font-medium tracking-[0.04em] text-[var(--gallery-bordeaux)] transition-opacity duration-500 ${
          showTitle ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Dora’s Art Gallery
      </div>
      <div
        className={`mt-1 text-[11px] uppercase tracking-[0.2em] text-[var(--gallery-muted)] transition-opacity delay-100 duration-500 ${
          showTitle ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Hódmezővásárhely
      </div>
    </div>
  );
};
