import React from 'react';
import { ARTWORKS, TEAM_MEMBERS, TRANSLATIONS } from '../data/galleryData';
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
    { label: t.coWeb, value: 'dorasartgaallery.vercel.app', tabular: false },
  ];

  const pillars = [
    { title: t.mvv1T, desc: t.mvv1D },
    { title: t.mvv2T, desc: t.mvv2D },
    { title: t.mvv3T, desc: t.mvv3D },
  ];

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface-alt)] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[var(--gallery-ink)] sm:text-5xl">
            {t.navAbout}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[var(--gallery-muted)]">
            {t.aboutLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <h2 className="mb-4 font-serif-display text-3xl text-[var(--gallery-ink)] sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <p className="mb-4 max-w-[540px] text-[15.5px] leading-relaxed text-[var(--gallery-muted)]">
              {t.aboutP1}
            </p>
            <p className="mb-7 max-w-[540px] text-[15.5px] leading-relaxed text-[var(--gallery-muted)]">
              {t.aboutP2}
            </p>

            <dl className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)] text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--gallery-muted)]">{fact.label}</dt>
                  <dd
                    className={`text-right font-medium text-[var(--gallery-ink)] ${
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
                className="border border-[var(--gallery-ink)] bg-transparent px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[var(--gallery-ink)] transition-colors duration-150 hover:bg-[var(--gallery-ink)] hover:text-[var(--gallery-bg)] focus-visible:outline-2 focus-visible:outline-[var(--gallery-ink)]"
              >
                {t.aboutCta}
              </button>
            </div>
          </div>

          <figure className="border border-[var(--gallery-rule)] bg-[var(--gallery-surface)] p-4">
            <button
              type="button"
              onClick={() => onOpenModal(portraitWork)}
              className="group block w-full cursor-pointer bg-[var(--gallery-bg)] focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)]"
              aria-label={`${portraitWork.title[lang]} — ${portraitWork.medium[lang]}`}
            >
              <img
                src={portraitWork.imageSrc}
                alt={`${portraitWork.title[lang]} — Tóth Enikő Dóra`}
                referrerPolicy="no-referrer"
                className="aspect-[4/5] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs text-[var(--gallery-muted)]">
              <span>{t.aboutCap}</span>
              <span>Tóth Enikő Dóra</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="border-b border-[var(--gallery-rule)] py-14 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="mb-8 font-serif-display text-3xl text-[var(--gallery-ink)] sm:text-4xl">
            {t.mvvHeading}
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-9">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-[var(--gallery-rule)] pt-5"
              >
                <h3 className="mb-2 font-serif-display text-2xl text-[var(--gallery-ink)]">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--gallery-muted)]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-14 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="mb-8 font-serif-display text-3xl text-[var(--gallery-ink)] sm:text-4xl">
            {t.teamHeading}
          </h2>
          <div className="divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)]">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.num}
                className="grid grid-cols-1 items-start gap-4 py-7 md:grid-cols-[56px_1.05fr_1.65fr] md:gap-7"
              >
                <div className="font-serif-display text-2xl tabular-nums text-[var(--gallery-bordeaux)]">
                  {member.num}
                </div>
                <div>
                  <h3 className="mb-1 font-serif-display text-2xl text-[var(--gallery-ink)] sm:text-[27px]">
                    {member.name}
                  </h3>
                  <div className="text-[13px] font-medium text-[var(--gallery-bordeaux)]">
                    {member.role[lang]}
                  </div>
                </div>
                <p className="text-[14.5px] leading-relaxed text-[var(--gallery-muted)]">
                  {member.bio[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
