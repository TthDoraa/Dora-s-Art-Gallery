import React from 'react';
import { TRANSLATIONS } from '../data/galleryData';
import { Language, PageId } from '../types/gallery';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = TRANSLATIONS[lang];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'gallery', label: t.navGallery },
    { id: 'exhibitions', label: t.navExhibitions },
    { id: 'contact', label: t.navContact },
    { id: 'privacy', label: t.navPrivacy },
    { id: 'terms', label: t.navTerms },
  ];

  return (
    <footer className="relative z-20 border-t border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-11 text-[13.5px] text-[var(--gallery-muted)] transition-colors duration-200">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-7 border-b border-[var(--gallery-rule)] pb-6">
          <div>
            <strong className="font-serif-display text-2xl font-medium text-[var(--gallery-ink)]">
              Dora’s Art Gallery
            </strong>
            <div className="mt-1">{t.conAddrV}</div>
            <div className="tabular-nums">
              doras.art.gallery@gmail.com · 0640450541 · 8:00 – 17:00
            </div>
          </div>

          <ul className="flex flex-wrap gap-5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="transition-colors duration-150 hover:text-[var(--gallery-bordeaux)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-4 text-xs">
          <span className="tabular-nums">
            &copy; 2026 Dora’s Art Gallery · Tóth Enikő Dóra ({t.coFormV}) ·
            HU2026112413
          </span>
          <span>
            Instagram:{' '}
            <a
              href="https://www.instagram.com/Dorasartgallery"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--gallery-bordeaux)]/40 underline-offset-2 hover:text-[var(--gallery-bordeaux)]"
            >
              @Dorasartgallery
            </a>{' '}
            · Facebook: Dora’s Art Gallery · dorasartgaallery.vercel.app
          </span>
        </div>
      </div>
    </footer>
  );
};
