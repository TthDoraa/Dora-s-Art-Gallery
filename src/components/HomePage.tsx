import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTWORKS, SERVICES, TRANSLATIONS } from '../data/galleryData';
import { Artwork, Language, PageId, ServiceItem } from '../types/gallery';
import { ArtworkCard } from './ArtworkCard';
import { PaintBlotchBackdrop } from './DecorativeBrushes';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenModal: (artwork: Artwork) => void;
  onInquireArtwork: (artwork: Artwork) => void;
  onInquireService: (service: ServiceItem) => void;
  onCustomRequest: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onNavigate,
  onOpenModal,
  onInquireArtwork,
  onInquireService,
  onCustomRequest,
}) => {
  const t = TRANSLATIONS[lang];

  const heroMain = ARTWORKS.find((a) => a.id === 5) ?? ARTWORKS[0];
  const heroSide = ARTWORKS.find((a) => a.id === 1) ?? ARTWORKS[1];
  const leadArtwork = ARTWORKS.find((a) => a.id === 6) ?? ARTWORKS[0];
  const pairA = ARTWORKS.find((a) => a.id === 3) ?? ARTWORKS[2];
  const pairB = ARTWORKS.find((a) => a.id === 7) ?? ARTWORKS[3];

  return (
    <div>
      {/* 1. Editorial Opening */}
      <section className="border-b border-[var(--gallery-rule)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="lg:pt-6">
            <div className="mb-4 text-xs uppercase tracking-[0.14em] text-[#8B2628]">
              {t.heroKicker}
            </div>

            <h1 className="mb-5 font-serif-display text-4xl leading-[1.08] text-[#1B1A19] sm:text-5xl lg:text-[58px]">
              {t.heroTitleLead}{' '}
              <em className="italic text-[#8B2628]">{t.heroTitleAccent}</em>
            </h1>

            <p className="mb-7 max-w-[460px] text-[15.5px] leading-relaxed text-[#665E57]">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="border border-[#8B2628] bg-[#8B2628] px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-[#6B1B1D] hover:bg-[#6B1B1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2628]"
              >
                {t.heroBtn1}
              </button>
              <button
                type="button"
                onClick={onCustomRequest}
                className="border border-[#1B1A19] bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#1B1A19] transition-colors duration-150 hover:bg-[#1B1A19] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1A19]"
              >
                {t.heroBtn2}
              </button>
            </div>

            <p className="mt-6 border-t border-[var(--gallery-rule)] pt-4 text-xs tabular-nums text-[#665E57]">
              {t.heroHours}
            </p>
          </div>

          {/* Two-artwork museum composition */}
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[1.15fr_0.85fr]">
            <figure className="border border-[var(--gallery-rule)] bg-white p-4">
              <button
                type="button"
                onClick={() => onOpenModal(heroMain)}
                className="group block w-full cursor-pointer bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
                aria-label={`${heroMain.title[lang]} — ${heroMain.medium[lang]}`}
              >
                <img
                  src={heroMain.imageSrc}
                  alt={`${heroMain.title[lang]} — Tóth Enikő Dóra`}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs text-[#665E57]">
                <span className="font-medium text-[#1B1A19]">
                  {heroMain.title[lang]}
                </span>
                <span>{heroMain.medium[lang]}</span>
              </figcaption>
            </figure>

            <figure className="border border-[#B69148]/45 bg-[#EFE8DC] p-3.5 sm:mt-16">
              <button
                type="button"
                onClick={() => onOpenModal(heroSide)}
                className="group block w-full cursor-pointer bg-white focus-visible:outline-2 focus-visible:outline-[#8B2628]"
                aria-label={`${heroSide.title[lang]} — ${heroSide.medium[lang]}`}
              >
                <img
                  src={heroSide.imageSrc}
                  alt={`${heroSide.title[lang]} — Tóth Enikő Dóra`}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 text-xs text-[#665E57]">
                <span className="font-medium text-[#1B1A19]">
                  {heroSide.title[lang]}
                </span>
                <span>{heroSide.medium[lang]}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Vision Quote inside Bordeaux Paint Blotch + Story */}
      <section className="border-b border-[var(--gallery-rule)] bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.48fr_0.52fr] lg:gap-14">
          <div className="relative px-7 py-10 sm:px-11 sm:py-12">
            <PaintBlotchBackdrop />
            <div className="relative z-10">
              <blockquote className="font-serif-display text-xl italic leading-[1.42] text-[#FAF7F2] sm:text-[22px]">
                {t.visionQuote}
              </blockquote>
              <cite className="mt-4 block text-[11px] not-italic uppercase tracking-[0.12em] text-[#E7CE99]">
                {t.visionSig}
              </cite>
            </div>
          </div>

          <div className="max-w-[560px]">
            <p className="mb-4 text-[15.5px] leading-relaxed text-[#665E57]">
              {t.visionP1}
            </p>
            <p className="mb-6 text-[15.5px] leading-relaxed text-[#665E57]">
              {t.visionP2}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 border-b border-[#8B2628] pb-0.5 text-[13px] font-medium text-[#8B2628] transition-colors duration-150 hover:border-[#1B1A19] hover:text-[#1B1A19] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
            >
              <span>{t.visionLink}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Featured Works (Editorial 3-tier salience) */}
      <section className="border-b border-[var(--gallery-rule)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif-display text-3xl text-[#1B1A19] sm:text-4xl">
              {t.featTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 border-b border-[#8B2628] pb-0.5 text-[13px] font-medium text-[#8B2628] transition-colors duration-150 hover:border-[#1B1A19] hover:text-[#1B1A19] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
            >
              <span>{t.featBtn}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Lead featured work */}
          <div className="mb-14 grid grid-cols-1 items-center gap-10 border-b border-[var(--gallery-rule)] pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <button
              type="button"
              onClick={() => onOpenModal(leadArtwork)}
              className="group block w-full cursor-pointer border border-transparent bg-[#EFE8DC] p-5 transition-colors duration-200 hover:border-[#B69148] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
              aria-label={`${leadArtwork.title[lang]} — ${leadArtwork.medium[lang]}`}
            >
              <img
                src={leadArtwork.imageSrc}
                alt={`${leadArtwork.title[lang]} — Tóth Enikő Dóra`}
                referrerPolicy="no-referrer"
                className="max-h-[440px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>

            <div>
              <div className="mb-2 flex items-center gap-2 text-xs text-[#665E57]">
                <span className="uppercase tracking-[0.14em] text-[#8B2628]">
                  {leadArtwork.catTxt[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{leadArtwork.accession}</span>
              </div>
              <h3 className="mb-2 font-serif-display text-3xl text-[#1B1A19] sm:text-4xl">
                {leadArtwork.title[lang]}
              </h3>
              <div className="mb-4 text-[13px] text-[#665E57]">
                {leadArtwork.medium[lang]} · {leadArtwork.price[lang]}
              </div>
              <p className="mb-6 max-w-[400px] text-[15px] leading-relaxed text-[#665E57]">
                {leadArtwork.desc[lang]}
              </p>
              <button
                type="button"
                onClick={() => onInquireArtwork(leadArtwork)}
                className="inline-flex items-center gap-1.5 border-b border-[#8B2628] pb-0.5 text-[13px] font-medium text-[#8B2628] transition-colors duration-150 hover:border-[#1B1A19] hover:text-[#1B1A19]"
              >
                <span>{t.inqShort}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Secondary staggered pair */}
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-14">
            <ArtworkCard
              artwork={pairA}
              lang={lang}
              onOpenModal={onOpenModal}
              onInquire={onInquireArtwork}
            />
            <ArtworkCard
              artwork={pairB}
              lang={lang}
              onOpenModal={onOpenModal}
              onInquire={onInquireArtwork}
              className="md:mt-12"
            />
          </div>
        </div>
      </section>

      {/* 4. Offerings Ledger */}
      <section className="border-b border-[var(--gallery-rule)] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mb-10">
            <h2 className="font-serif-display text-3xl text-[#1B1A19] sm:text-4xl">
              {t.srvTitle}
            </h2>
          </div>

          <div className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)]">
            {SERVICES.map((service) => (
              <div
                key={service.num}
                className="grid grid-cols-1 items-start gap-4 py-7 md:grid-cols-[56px_1.05fr_1.65fr_auto] md:gap-7"
              >
                <div className="font-serif-display text-2xl tabular-nums text-[#8B2628]">
                  {service.num}
                </div>
                <div>
                  <h3 className="mb-1 font-serif-display text-2xl text-[#1B1A19] sm:text-[27px]">
                    {service.title[lang]}
                  </h3>
                  <div className="text-[13px] font-medium text-[#8B2628]">
                    {service.price[lang]}
                  </div>
                </div>
                <p className="text-[14.5px] leading-relaxed text-[#665E57]">
                  {service.desc[lang]}
                </p>
                <div className="md:justify-self-end">
                  <button
                    type="button"
                    onClick={() => onInquireService(service)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#8B2628] pb-0.5 text-[13px] font-medium text-[#8B2628] transition-colors duration-150 hover:border-[#1B1A19] hover:text-[#1B1A19]"
                  >
                    <span>{t.srvBtn}</span>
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
