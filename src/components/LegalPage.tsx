import React from 'react';
import { TRANSLATIONS } from '../data/galleryData';
import { Language } from '../types/gallery';

interface LegalPageProps {
  lang: Language;
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ lang, type }) => {
  const t = TRANSLATIONS[lang];

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? t.privTitle : t.termsTitle;
  const lead = isPrivacy ? t.privLead : t.termsLead;

  const sections = isPrivacy
    ? [
        { heading: t.privH1, body: t.privP1 },
        { heading: t.privH2, body: t.privP2 },
        { heading: t.privH3, body: t.privP3 },
      ]
    : [
        { heading: t.termsH1, body: t.termsP1 },
        { heading: t.termsH2, body: t.termsP2 },
        { heading: t.termsH3, body: t.termsP3 },
      ];

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface-alt)] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[var(--gallery-ink)] sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[var(--gallery-muted)]">
            {lead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-14 lg:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-[760px]">
            {sections.map((sec, idx) => (
              <div key={sec.heading} className={idx > 0 ? 'mt-8' : ''}>
                <h2 className="mb-2.5 font-serif-display text-2xl text-[var(--gallery-ink)] sm:text-[28px]">
                  {sec.heading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--gallery-muted)]">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
