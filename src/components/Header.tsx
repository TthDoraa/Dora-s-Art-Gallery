import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/galleryData';
import { Language, PageId, ThemeMode } from '../types/gallery';
import { DoraLogoSvg } from './DecorativeBrushes';

interface HeaderProps {
  lang: Language;
  theme: ThemeMode;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onQuickInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  theme,
  activePage,
  onNavigate,
  onChangeLang,
  onToggleTheme,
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

  const legalItems: { id: PageId; label: string }[] = [
    { id: 'privacy', label: t.navPrivacy },
    { id: 'terms', label: t.navTerms },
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
      <header className="sticky top-0 z-40 border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)]/95 backdrop-blur-sm transition-colors duration-200">
        <div className="mx-auto flex h-20 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.menuBtn}
              aria-expanded={drawerOpen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[var(--gallery-ink)] transition-colors duration-150 hover:text-[var(--gallery-bordeaux)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gallery-bordeaux)]"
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
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gallery-bordeaux)]"
          >
            <DoraLogoSvg className="h-14 w-auto sm:h-[62px]" />
          </a>

          {/* Zone 2: Desktop single-line navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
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
                  className={`shrink-0 whitespace-nowrap border-b pb-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gallery-bordeaux)] ${
                    isActive
                      ? 'border-[var(--gallery-bordeaux)] text-[var(--gallery-bordeaux)]'
                      : 'border-transparent text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch, Language switch, and Primary CTA */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Switch color theme"
              className="shrink-0 whitespace-nowrap border border-[var(--gallery-rule)] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--gallery-muted)] transition-colors duration-150 hover:border-[var(--gallery-bordeaux)] hover:text-[var(--gallery-ink)] focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)]"
            >
              {theme === 'light' ? t.themeDark : t.themeLight}
            </button>

            <div
              className="notranslate flex items-center gap-1.5 text-xs tracking-wide"
              role="group"
              aria-label="Language"
              translate="no"
            >
              <button
                type="button"
                lang="en"
                translate="no"
                aria-label="English"
                onClick={() => onChangeLang('en')}
                className={`notranslate min-h-[36px] px-1.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)] ${
                  lang === 'en'
                    ? 'border-b border-[var(--gallery-bordeaux)] text-[var(--gallery-bordeaux)]'
                    : 'text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]'
                }`}
              >
                EN
              </button>
              <span className="text-[var(--gallery-rule)]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                lang="hu"
                translate="no"
                aria-label="Magyar"
                onClick={() => onChangeLang('hu')}
                className={`notranslate min-h-[36px] px-1.5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)] ${
                  lang === 'hu'
                    ? 'border-b border-[var(--gallery-bordeaux)] text-[var(--gallery-bordeaux)]'
                    : 'text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]'
                }`}
              >
                HU
              </button>
            </div>

            <button
              type="button"
              onClick={onQuickInquiry}
              className="hidden shrink-0 whitespace-nowrap border border-[var(--gallery-bordeaux-solid)] bg-[var(--gallery-bordeaux-solid)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-[var(--gallery-bordeaux-hover)] hover:bg-[var(--gallery-bordeaux-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gallery-bordeaux)] sm:inline-flex"
            >
              {t.navCta}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#141312]/55 transition-opacity duration-200 lg:hidden ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      <aside
        aria-hidden={!drawerOpen}
        aria-label="Site navigation"
        className={`fixed left-0 top-0 z-50 flex h-full w-[320px] max-w-[86vw] flex-col justify-between overflow-y-auto border-r border-[var(--gallery-rule)] bg-[var(--gallery-surface)] p-7 transition-transform duration-200 ease-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[var(--gallery-rule)] pb-4">
            <span className="font-serif-display text-xl text-[var(--gallery-bordeaux)]">
              Dora’s Art Gallery
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.closeMenu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)] focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="my-6 flex flex-col gap-3">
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
                        ? 'border-[var(--gallery-bordeaux)] text-[var(--gallery-bordeaux)]'
                        : 'border-transparent text-[var(--gallery-ink)] hover:text-[var(--gallery-bordeaux)]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-2 border-t border-[var(--gallery-rule)] pt-4">
            {legalItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`inline-block w-fit border-b pb-0.5 text-[13px] transition-colors duration-150 ${
                    isActive
                      ? 'border-[var(--gallery-bordeaux)] font-medium text-[var(--gallery-bordeaux)]'
                      : 'border-transparent text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-3 border-t border-[var(--gallery-rule)] pt-5 text-xs text-[var(--gallery-muted)]">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onQuickInquiry();
            }}
            className="w-full border border-[var(--gallery-bordeaux-solid)] bg-[var(--gallery-bordeaux-solid)] px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[var(--gallery-bordeaux-hover)]"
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
