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
import { ARTWORKS } from './data/galleryData';
import {
  Artwork,
  CategoryFilter,
  ExhibitionItem,
  InquiryTopic,
  Language,
  PageId,
  ServiceItem,
} from './types/gallery';

export default function App() {
  const [lang, setLang] = useState<Language>('hu');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [modalArtwork, setModalArtwork] = useState<Artwork | null>(null);

  const [prefillTopic, setPrefillTopic] = useState<InquiryTopic>('Original Paintings');
  const [prefillSubject, setPrefillSubject] = useState('');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [prefillNonce, setPrefillNonce] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const navigateTo = (page: PageId) => {
    setModalArtwork(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1B1A19]">
      <EdgeBrushDecorations />

      <Header
        lang={lang}
        activePage={activePage}
        onNavigate={navigateTo}
        onChangeLang={setLang}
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
