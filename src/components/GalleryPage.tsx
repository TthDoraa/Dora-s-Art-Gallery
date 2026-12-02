import React from 'react';
import { ARTWORKS, TRANSLATIONS } from '../data/galleryData';
import { Artwork, CategoryFilter, Language } from '../types/gallery';
import { ArtworkCard } from './ArtworkCard';

interface GalleryPageProps {
  lang: Language;
  activeFilter: CategoryFilter;
  onFilterChange: (cat: CategoryFilter) => void;
  onOpenModal: (artwork: Artwork) => void;
  onInquire: (artwork: Artwork) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  lang,
  activeFilter,
  onFilterChange,
  onOpenModal,
  onInquire,
}) => {
  const t = TRANSLATIONS[lang];

  const filterTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'stilllife', label: t.catStill },
    { id: 'figurative', label: t.catFig },
    { id: 'series', label: t.catSeries },
  ];

  const filteredArtworks =
    activeFilter === 'all'
      ? ARTWORKS
      : ARTWORKS.filter((item) => item.cat === activeFilter);

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface-alt)] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[var(--gallery-ink)] sm:text-5xl">
            {t.navGallery}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[var(--gallery-muted)]">
            {t.galLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-[var(--gallery-surface)] py-12 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div
            role="tablist"
            aria-label={t.navGallery}
            className="mb-10 flex flex-wrap gap-5 border-b border-[var(--gallery-rule)] pb-3.5 sm:gap-7"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`shrink-0 whitespace-nowrap border-b-2 pb-1.5 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gallery-bordeaux)] ${
                    isActive
                      ? 'border-[var(--gallery-bordeaux)] font-medium text-[var(--gallery-bordeaux)]'
                      : 'border-transparent text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {filteredArtworks.length === 0 ? (
            <p className="py-12 text-center text-sm text-[var(--gallery-muted)]">
              {t.emptyGallery}
            </p>
          ) : (
            <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredArtworks.map((artwork) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  lang={lang}
                  allowWide={activeFilter === 'all'}
                  onOpenModal={onOpenModal}
                  onInquire={onInquire}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
