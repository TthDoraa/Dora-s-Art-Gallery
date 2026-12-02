/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ArtworkModal } from './components/ArtworkModal';
import { ContactPage } from './components/ContactPage';
import { EdgeBrushDecorations } from './components/DecorativeBrushes';
import { ExhibitionsPage } from './components/ExhibitionsPage';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalPage } from './components/LegalPage';
import { Preloader } from './components/Preloader';
import { ARTWORKS } from './data/galleryData';
import {
  Artwork,
  CategoryFilter,
  ExhibitionItem,
  InquiryTopic,
  Language,
  PageId,
  ServiceItem,
  ThemeMode,
} from './types/gallery';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'gallery',
  'exhibitions',
  'contact',
  'privacy',
  'terms',
];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function getStoredLang(): Language {
  try {
    const saved = window.localStorage.getItem('dag-lang');
    return saved === 'hu' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

function getStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('dag-theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getStoredLang);
  const [theme, setTheme] = useState<ThemeMode>(getStoredTheme);
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [modalArtwork, setModalArtwork] = useState<Artwork | null>(null);

  const [prefillTopic, setPrefillTopic] = useState<InquiryTopic>('Original Paintings');
  const [prefillSubject, setPrefillSubject] = useState('');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [prefillNonce, setPrefillNonce] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('dag-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('dag-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setModalArtwork(null);
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setModalArtwork(null);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash || window.location.pathname + window.location.search);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const launchInquiry = (topic: InquiryTopic, subject: string) => {
    const greeting =
      lang === 'hu'
        ? `Tisztelt Dora’s Art Gallery! Szeretnék érdeklődni: ${subject}.`
        : `Dear Dora’s Art Gallery, I would like to inquire about: ${subject}.`;

    setPrefillTopic(topic);
    setPrefillSubject(subject);
    setPrefillMessage(subject ? greeting : '');
    setPrefillNonce((n) => n + 1);
    navigateTo('contact');
  };

  const handleInquireArtwork = (artwork: Artwork) => {
    launchInquiry('Original Paintings', artwork.title[lang]);
  };

  const handleInquireService = (service: ServiceItem) => {
    launchInquiry(service.type, service.title[lang]);
  };

  const handleInquireExhibition = (exhibition: ExhibitionItem) => {
    launchInquiry('Art Exhibitions', exhibition.title[lang]);
  };

  const handleCustomRequest = () => {
    const subject =
      lang === 'hu' ? 'Egyedi műalkotás rendelése' : 'Custom Artwork Commission';
    launchInquiry('Custom Artwork', subject);
  };

  const handleQuickInquiry = () => {
    setPrefillTopic('Original Paintings');
    setPrefillSubject('');
    setPrefillMessage('');
    setPrefillNonce((n) => n + 1);
    navigateTo('contact');
  };

  return (
    <div className="relative min-h-screen bg-[var(--gallery-bg)] text-[var(--gallery-ink)] transition-colors duration-200">
      <Preloader theme={theme} />
      <EdgeBrushDecorations />

      <Header
        lang={lang}
        theme={theme}
        activePage={activePage}
        onNavigate={navigateTo}
        onChangeLang={setLang}
        onToggleTheme={toggleTheme}
        onQuickInquiry={handleQuickInquiry}
      />

      <main className="relative z-20">
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={navigateTo}
            onOpenModal={setModalArtwork}
            onInquireArtwork={handleInquireArtwork}
            onInquireService={handleInquireService}
            onCustomRequest={handleCustomRequest}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            lang={lang}
            onNavigate={navigateTo}
            onOpenModal={setModalArtwork}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryPage
            lang={lang}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onOpenModal={setModalArtwork}
            onInquire={handleInquireArtwork}
          />
        )}

        {activePage === 'exhibitions' && (
          <ExhibitionsPage
            lang={lang}
            onInquireExhibition={handleInquireExhibition}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            lang={lang}
            prefillTopic={prefillTopic}
            prefillSubject={prefillSubject}
            prefillMessage={prefillMessage}
            prefillNonce={prefillNonce}
          />
        )}

        {(activePage === 'privacy' || activePage === 'terms') && (
          <LegalPage lang={lang} type={activePage} />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigateTo} />

      <ArtworkModal
        artwork={modalArtwork}
        artworks={ARTWORKS}
        lang={lang}
        onClose={() => setModalArtwork(null)}
        onSelectArtwork={setModalArtwork}
        onInquire={handleInquireArtwork}
      />
    </div>
  );
}
