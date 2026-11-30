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
      <section className="border-b border-[var(--gallery-rule)] bg-[#EFE8DC] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[#1B1A19] sm:text-5xl">
            {t.navExhibitions}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[#665E57]">
            {t.exLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)]">
            {EXHIBITIONS.map((ex) => (
              <div
                key={ex.num}
                className="grid grid-cols-1 items-start gap-4 py-8 lg:grid-cols-[260px_1fr_auto] lg:gap-8"
              >
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.1em] text-[#8B2628]">
                    {ex.status[lang]}
                  </div>
                  <div className="mt-1.5 text-sm tabular-nums text-[#1B1A19]">
                    {ex.dateRange[lang]}
                  </div>
                  <div className="mt-0.5 text-xs text-[#665E57]">
                    {ex.location[lang]}
                  </div>
                </div>

                <div>
                  <h2 className="mb-2 font-serif-display text-2xl text-[#1B1A19] sm:text-3xl">
                    {ex.title[lang]}
                  </h2>
                  <p className="max-w-[580px] text-[15px] leading-relaxed text-[#665E57]">
                    {ex.desc[lang]}
                  </p>
                </div>

                <div className="lg:justify-self-end">
                  <button
                    type="button"
                    onClick={() => onInquireExhibition(ex)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#8B2628] pb-0.5 text-[13px] font-medium text-[#8B2628] transition-colors duration-150 hover:border-[#1B1A19] hover:text-[#1B1A19]"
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
