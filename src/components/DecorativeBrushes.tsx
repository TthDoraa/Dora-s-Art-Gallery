import React from 'react';

export const DoraLogoSvg: React.FC<{ className?: string }> = ({ className = 'h-14 w-auto' }) => (
  <svg
    className={className}
    viewBox="0 0 320 198"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Dora's Art Gallery monogram"
  >
    <text
      x="160"
      y="36"
      textAnchor="middle"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontWeight="500"
      fontSize="38"
      letterSpacing="1"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    >
      Dora&apos;s Art Gallery
    </text>
    <path
      d="M 69 78 C 85 52, 134 48, 174 58 C 214 68, 212 96, 176 118 C 142 138, 92 146, 65 130 C 78 135, 118 134, 152 114 C 186 94, 192 72, 162 64 C 132 56, 86 64, 69 78 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
    <path
      d="M 129 56 L 82 126 L 88 128 L 136 58 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
    <path
      d="M 162 56 L 106 130 L 113 132 L 158 69 L 146 139 C 145 145, 151 148, 154 142 L 166 59 C 167 55, 164 54, 162 56 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
    <path
      d="M 111 77 C 132 79, 141 97, 142 134 C 137 104, 128 84, 108 82 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
    <path
      d="M 211 106 C 194 114, 168 132, 154 156 C 141 178, 151 193, 174 189 C 177 183, 184 166, 190 150 L 207 150 L 209 144 L 184 144 C 179 158, 174 173, 171 180 C 160 183, 154 174, 163 158 C 175 137, 197 121, 211 106 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
    <path
      d="M 149 169 L 143 189 L 150 187 L 155 170 Z"
      className="fill-[#A53432] dark:fill-[#D96B6D]"
    />
  </svg>
);

export const EdgeBrushDecorations: React.FC = () => (
  <>
    <div
      className="pointer-events-none fixed left-0 top-20 bottom-0 z-10 hidden w-[clamp(24px,6vw,124px)] overflow-hidden opacity-60 sm:block lg:opacity-100 dark:opacity-70"
      aria-hidden="true"
    >
      <svg viewBox="0 0 130 1000" preserveAspectRatio="none" className="block h-full w-full">
        <defs>
          <filter id="brush-tex-l" x="-15%" y="-5%" width="145%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.032 0.075" numOctaves={3} seed={4} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g filter="url(#brush-tex-l)">
          <path d="M -10 15 C 48 26, 78 105, 32 230 C 10 290, 56 365, 22 452 C 6 492, -6 518, -10 530 Z" fill="#8B2628" opacity="0.34" />
          <path d="M -8 38 C 30 60, 48 138, 16 225 C 2 268, 28 328, 8 395 L -10 410 Z" fill="#6B1B1D" opacity="0.38" />
          <path d="M 38 78 C 58 124, 52 178, 30 226" stroke="#8B2628" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />
          <path d="M 54 110 C 66 146, 62 184, 46 216" stroke="#A53432" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M 24 270 C 44 316, 42 368, 18 422" stroke="#A53432" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.42" />
          <path d="M -10 495 C 20 510, 32 548, 10 595 L -10 610 Z" fill="#A53432" opacity="0.28" />
          <path d="M 22 518 C 36 544, 30 572, 16 598" stroke="#8B2628" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M -10 608 C 36 632, 66 710, 26 808 C 8 854, 48 920, 14 982 L -10 995 Z" fill="#8B2628" opacity="0.34" />
          <path d="M -8 655 C 24 688, 34 752, 8 824 L -10 842 Z" fill="#6B1B1D" opacity="0.36" />
          <path d="M 36 686 C 54 732, 46 786, 22 842" stroke="#8B2628" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.44" />
          <path d="M 22 872 C 36 912, 32 950, 14 985" stroke="#A53432" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.38" />
        </g>
      </svg>
    </div>

    <div
      className="pointer-events-none fixed right-0 top-20 bottom-0 z-10 hidden w-[clamp(24px,6vw,124px)] overflow-hidden opacity-60 sm:block lg:opacity-100 dark:opacity-70"
      aria-hidden="true"
    >
      <svg viewBox="0 0 130 1000" preserveAspectRatio="none" className="block h-full w-full">
        <defs>
          <filter id="brush-tex-r" x="-25%" y="-5%" width="145%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.032 0.075" numOctaves={3} seed={11} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g filter="url(#brush-tex-r)">
          <path d="M 140 48 C 94 74, 72 152, 106 244 C 122 288, 134 316, 140 330 Z" fill="#8B2628" opacity="0.3" />
          <path d="M 138 92 C 108 118, 98 175, 118 242 L 140 265 Z" fill="#6B1B1D" opacity="0.34" />
          <path d="M 90 112 C 74 162, 82 214, 102 268" stroke="#A53432" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.44" />
          <path d="M 76 154 C 66 190, 72 224, 86 256" stroke="#8B2628" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.36" />
          <path d="M 140 385 C 82 418, 56 508, 94 622 C 118 696, 68 784, 104 888 C 120 934, 132 965, 140 985 Z" fill="#8B2628" opacity="0.34" />
          <path d="M 138 438 C 100 474, 84 548, 112 634 C 126 682, 98 752, 120 822 L 140 836 Z" fill="#6B1B1D" opacity="0.38" />
          <path d="M 78 485 C 62 536, 70 594, 92 652" stroke="#8B2628" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.45" />
          <path d="M 64 528 C 54 568, 60 606, 74 644" stroke="#A53432" strokeWidth="1.7" strokeLinecap="round" fill="none" opacity="0.36" />
          <path d="M 96 728 C 76 778, 82 836, 104 892" stroke="#A53432" strokeWidth="2.3" strokeLinecap="round" fill="none" opacity="0.42" />
        </g>
      </svg>
    </div>
  </>
);

export const PaintBlotchBackdrop: React.FC = () => (
  <svg
    className="pointer-events-none absolute -inset-x-4 -inset-y-3 z-0 h-[calc(100%+24px)] w-[calc(100%+32px)]"
    viewBox="0 0 500 400"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <filter id="blotch-tex" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={4} seed={7} result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale={11} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g filter="url(#blotch-tex)">
      <path
        d="M 38 42 C 125 14, 290 12, 412 34 C 468 44, 488 102, 476 184 C 466 258, 482 324, 434 360 C 356 388, 175 390, 74 368 C 22 356, 12 288, 22 204 C 28 134, 6 72, 38 42 Z"
        fill="#A53432"
        opacity="0.34"
      />
      <path
        d="M 46 48 C 144 26, 304 28, 414 44 C 464 52, 474 114, 464 190 C 454 260, 462 324, 416 350 C 338 378, 170 374, 74 356 C 28 346, 22 282, 30 202 C 36 130, 18 70, 46 48 Z"
        fill="#7D1E20"
        opacity="0.96"
      />
      <path
        d="M 74 72 C 174 52, 326 56, 416 74 C 446 80, 448 164, 438 238 C 428 302, 416 326, 344 342 C 238 358, 118 348, 72 326 C 46 314, 48 178, 56 116 C 60 88, 62 76, 74 72 Z"
        fill="#631618"
        opacity="0.45"
      />
      <circle cx="468" cy="38" r="7" fill="#8B2628" opacity="0.78" />
      <circle cx="484" cy="60" r="3.5" fill="#A53432" opacity="0.65" />
      <circle cx="24" cy="368" r="6" fill="#8B2628" opacity="0.72" />
      <circle cx="44" cy="384" r="3" fill="#6B1B1D" opacity="0.6" />
      <path d="M 442 356 C 462 362, 478 352, 484 342" stroke="#8B2628" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 16 58 C 28 42, 44 26, 64 20" stroke="#A53432" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.65" />
    </g>
  </svg>
);
