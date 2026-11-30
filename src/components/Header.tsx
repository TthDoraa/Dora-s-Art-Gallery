import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/galleryData';
import { Language, PageId } from '../types/gallery';
import { DoraLogoSvg } from './DecorativeBrushes';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onChangeLang: (lang: Language) => void;
  onQuickInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  activePage,
  onNavigate,
  onChangeLang,
  onQuickInquiry,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'gallery', label: t.navGallery },
    { id: 'exhibitions', label: t.navExhibitions },
    { id: 'contact', label: t.navContact },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleNavClick = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--gallery-rule)] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.menuBtn}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#1B1A19] transition-colors duration-150 hover:text-[#8B2628] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2628]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.menuBtn}</span>
            </button>
          </div>

          {/* Zone 1: Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="Dora's Art Gallery"
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B2628]"
          >
            <DoraLogoSvg className="h-14 w-auto sm:h-[62px]" />
          </a>

          {/* Zone 2: Desktop single-line navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`shrink-0 whitespace-nowrap border-b pb-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B2628] ${
                    isActive
                      ? 'border-[#8B2628] text-[#8B2628]'
                      : 'border-transparent text-[#665E57] hover:text-[#1B1A19]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language switch & Primary CTA */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <div
              className="flex items-center gap-1.5 text-xs tracking-wide"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => onChangeLang('hu')}
                className={`min-h-[36px] px-1.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#8B2628] ${
                  lang === 'hu'
                    ? 'border-b border-[#8B2628] text-[#8B2628]'
                    : 'text-[#665E57] hover:text-[#1B1A19]'
                }`}
              >
                HU
              </button>
              <span className="text-[var(--gallery-rule)]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`min-h-[36px] px-1.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#8B2628] ${
                  lang === 'en'
                    ? 'border-b border-[#8B2628] text-[#8B2628]'
                    : 'text-[#665E57] hover:text-[#1B1A19]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onQuickInquiry}
              className="hidden shrink-0 whitespace-nowrap border border-[#8B2628] bg-[#8B2628] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-[#6B1B1D] hover:bg-[#6B1B1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2628] sm:inline-flex"
            >
              {t.navCta}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#1B1A19]/45 transition-opacity duration-200 lg:hidden ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      <aside
        aria-hidden={!drawerOpen}
        className={`fixed left-0 top-0 z-50 flex h-full w-[320px] max-w-[86vw] flex-col justify-between border-r border-[var(--gallery-rule)] bg-white p-7 transition-transform duration-200 ease-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[var(--gallery-rule)] pb-4">
            <span className="font-serif-display text-xl text-[#8B2628]">
              Dora’s Art Gallery
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.closeMenu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#665E57] transition-colors hover:text-[#1B1A19] focus-visible:outline-2 focus-visible:outline-[#8B2628]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="my-7 flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`inline-block border-b pb-1 font-serif-display text-3xl transition-colors duration-150 ${
                      isActive
                        ? 'border-[#8B2628] text-[#8B2628]'
                        : 'border-transparent text-[#1B1A19] hover:text-[#8B2628]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid gap-3 border-t border-[var(--gallery-rule)] pt-5 text-xs text-[#665E57]">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onQuickInquiry();
            }}
            className="w-full border border-[#8B2628] bg-[#8B2628] px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#6B1B1D]"
          >
            {t.navCta}
          </button>
          <div>
            <div>{t.conAddrV}</div>
            <div>doras.art.gallery@gmail.com</div>
            <div className="tabular-nums">0640450541 · 8:00 – 17:00</div>
          </div>
        </div>
      </aside>
    </>
  );
};
