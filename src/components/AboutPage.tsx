import React from 'react';
import { ARTWORKS, TRANSLATIONS } from '../data/galleryData';
import { Artwork, Language, PageId } from '../types/gallery';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenModal: (artwork: Artwork) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const t = TRANSLATIONS[lang];
  const portraitWork = ARTWORKS.find((a) => a.id === 8) ?? ARTWORKS[7];

  const facts = [
    { label: t.coName, value: 'Dora’s Art Gallery', tabular: false },
    { label: t.coForm, value: t.coFormV, tabular: false },
    { label: t.coFounder, value: 'Tóth Enikő Dóra', tabular: false },
    { label: t.coDate, value: '2026.11.24', tabular: true },
    { label: t.coTax, value: 'HU2026112413', tabular: true },
    { label: t.coWeb, value: 'd.Agallery.com', tabular: false },
  ];

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[#EFE8DC] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[#1B1A19] sm:text-5xl">
            {t.navAbout}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[#665E57]">
            {t.aboutLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <h2 className="mb-4 font-serif-display text-3xl text-[#1B1A19] sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <p className="mb-4 max-w-[540px] text-[15.5px] leading-relaxed text-[#665E57]">
              {t.aboutP1}
            </p>
            <p className="mb-7 max-w-[540px] text-[15.5px] leading-relaxed text-[#665E57]">
              {t.aboutP2}
            </p>

            <dl className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)] text-sm">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex justify-between gap-4 py-3"
                >
                  <dt className="text-[#665E57]">{fact.label}</dt>
                  <dd
                    className={`text-right font-medium text-[#1B1A19] ${
                      fact.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="border border-[#1B1A19] bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#1B1A19] transition-colors duration-150 hover:bg-[#1B1A19] hover:text-white focus-visible:outline-2 focus-visible:outline-[#1B1A19]"
              >
                {t.aboutCta}
              </button>
            </div>
          </div>

          <figure className="border border-[var(--gallery-rule)] bg-white p-4">
            <button
              type="button"
              onClick={() => onOpenModal(portraitWork)}
              className="group block w-full cursor-pointer bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
              aria-label={`${portraitWork.title[lang]} — ${portraitWork.medium[lang]}`}
            >
              <img
                src={portraitWork.imageSrc}
                alt={`${portraitWork.title[lang]} — Tóth Enikő Dóra`}
                referrerPolicy="no-referrer"
                className="aspect-[4/5] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs text-[#665E57]">
              <span>{t.aboutCap}</span>
              <span>Tóth Enikő Dóra</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
};
