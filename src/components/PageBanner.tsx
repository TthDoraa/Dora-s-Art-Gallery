import React from 'react';

interface PageBannerProps {
  title: string;
  lead: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ title, lead }) => {
  return (
    <section className="relative overflow-hidden border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface-alt)] py-12 lg:py-14">
      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 select-none sm:right-6"
        >
          <svg
            viewBox="104 12 174 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[118px] w-auto -rotate-2 text-[var(--gallery-bordeaux)] opacity-[0.18] sm:h-[148px] dark:opacity-[0.22]"
          >
            <g
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {/* Long diagonal crossbar of T */}
              <path d="M 113 116 Q 182 67 252 21" strokeWidth="2.4" />
              {/* Vertical stem of T */}
              <path d="M 163 82 Q 158 112 154 143" strokeWidth="2.2" />
              {/* Short 't' stem */}
              <path d="M 167 91 L 163 129" strokeWidth="1.95" />
              {/* 'h' stem, arch, and rising flourish */}
              <path
                d="M 175 88 L 168 128 C 171 119, 175 114, 177 115 C 179 116, 177 123, 177 126 C 186 117, 197 107, 208 96"
                strokeWidth="2"
              />
              {/* Script 'E' */}
              <path
                d="M 208 67 C 199 68, 194 76, 195 83 C 196 86, 201 86, 203 87 C 197 92, 185 107, 173 127"
                strokeWidth="2.05"
              />
              {/* Sweeping diagonal loop */}
              <path
                d="M 161 142 C 182 121, 212 96, 235 78 C 216 95, 195 112, 178 128 C 202 108, 229 88, 245 81 C 253 78, 252 88, 246 95 C 234 107, 212 119, 196 127"
                strokeWidth="2"
              />
              {/* Trailing 'or' flourish */}
              <path
                d="M 229 111 C 223 111, 218 117, 221 121 C 224 124, 231 120, 233 114 C 234 111, 230 110, 229 111 C 234 108, 240 105, 243 106 C 245 107, 237 115, 236 118 C 236 120, 250 118, 267 116"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-10">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[var(--gallery-ink)] sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[var(--gallery-muted)]">
            {lead}
          </p>
        </div>
      </div>
    </section>
  );
};
