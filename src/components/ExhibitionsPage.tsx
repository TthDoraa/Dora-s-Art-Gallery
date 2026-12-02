import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EXHIBITIONS, TRANSLATIONS } from '../data/galleryData';
import { ExhibitionItem, Language } from '../types/gallery';

interface ExhibitionsPageProps {
  lang: Language;
  onInquireExhibition: (exhibition: ExhibitionItem) => void;
}

export const ExhibitionsPage: React.FC<ExhibitionsPageProps> = ({
  lang,
  onInquireExhibition,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface-alt)] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[var(--gallery-ink)] sm:text-5xl">
            {t.navExhibitions}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[var(--gallery-muted)]">
            {t.exLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-12 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)]">
            {EXHIBITIONS.map((ex) => (
              <div
                key={ex.num}
                className="grid grid-cols-1 items-start gap-4 py-8 lg:grid-cols-[260px_1fr_auto] lg:gap-8"
              >
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--gallery-bordeaux)]">
                    {ex.status[lang]}
                  </div>
                  <div className="mt-1.5 text-sm tabular-nums text-[var(--gallery-ink)]">
                    {ex.dateRange[lang]}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--gallery-muted)]">
                    {ex.location[lang]}
                  </div>
                </div>

                <div>
                  <h2 className="mb-2 font-serif-display text-2xl text-[var(--gallery-ink)] sm:text-3xl">
                    {ex.title[lang]}
                  </h2>
                  <p className="max-w-[580px] text-[15px] leading-relaxed text-[var(--gallery-muted)]">
                    {ex.desc[lang]}
                  </p>
                </div>

                <div className="lg:justify-self-end">
                  <button
                    type="button"
                    onClick={() => onInquireExhibition(ex)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[var(--gallery-bordeaux)] pb-0.5 text-[13px] font-medium text-[var(--gallery-bordeaux)] transition-colors duration-150 hover:border-[var(--gallery-ink)] hover:text-[var(--gallery-ink)]"
                  >
                    <span>{t.exBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
