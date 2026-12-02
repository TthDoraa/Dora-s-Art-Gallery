import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/galleryData';
import { Artwork, Language } from '../types/gallery';

interface ArtworkModalProps {
  artwork: Artwork | null;
  artworks: Artwork[];
  lang: Language;
  onClose: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onInquire: (artwork: Artwork) => void;
}

export const ArtworkModal: React.FC<ArtworkModalProps> = ({
  artwork,
  artworks,
  lang,
  onClose,
  onSelectArtwork,
  onInquire,
}) => {
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    setImgError(false);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = artworks.findIndex((a) => a.id === artwork.id);
        const next = artworks[(idx + 1) % artworks.length];
        if (next) onSelectArtwork(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = artworks.findIndex((a) => a.id === artwork.id);
        const prev = artworks[(idx - 1 + artworks.length) % artworks.length];
        if (prev) onSelectArtwork(prev);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [artwork, artworks, onClose, onSelectArtwork]);

  if (!artwork) return null;

  const currentIndex = artworks.findIndex((a) => a.id === artwork.id);
  const handlePrev = () => {
    const prev = artworks[(currentIndex - 1 + artworks.length) % artworks.length];
    if (prev) onSelectArtwork(prev);
  };
  const handleNext = () => {
    const next = artworks[(currentIndex + 1) % artworks.length];
    if (next) onSelectArtwork(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-artwork-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141312]/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-[940px] grid-cols-1 overflow-y-auto border border-[var(--gallery-rule)] bg-[var(--gallery-surface)] md:grid-cols-[1.15fr_0.85fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeMenu}
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-[var(--gallery-rule)] bg-[var(--gallery-surface)] text-[var(--gallery-ink)] transition-colors duration-150 hover:bg-[var(--gallery-bordeaux-solid)] hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--gallery-bordeaux)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative flex min-h-[300px] items-center justify-center bg-[var(--gallery-surface-alt)] p-6 sm:p-8">
          {!imgError ? (
            <img
              src={artwork.imageSrc}
              alt={`${artwork.title[lang]} — Tóth Enikő Dóra`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-[65vh] w-full object-contain"
            />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center border border-[var(--gallery-bordeaux)]/25 bg-[var(--gallery-bg)] p-6 text-center">
              <ImageOff
                className="mb-2 h-7 w-7 text-[var(--gallery-bordeaux)]"
                aria-hidden="true"
              />
              <span className="font-serif-display text-xl text-[var(--gallery-ink)]">
                {artwork.title[lang]}
              </span>
            </div>
          )}

          {artworks.length > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.mPrev}
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--gallery-rule)] bg-[var(--gallery-surface)]/95 text-[var(--gallery-ink)] transition-colors hover:border-[var(--gallery-bordeaux)] hover:text-[var(--gallery-bordeaux)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.mNext}
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--gallery-rule)] bg-[var(--gallery-surface)]/95 text-[var(--gallery-ink)] transition-colors hover:border-[var(--gallery-bordeaux)] hover:text-[var(--gallery-bordeaux)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-9">
          <div className="mb-2 text-xs uppercase tracking-[0.14em] text-[var(--gallery-bordeaux)]">
            {artwork.catTxt[lang]}
          </div>

          <h2
            id="modal-artwork-title"
            className="font-serif-display text-3xl text-[var(--gallery-ink)] sm:text-4xl"
          >
            {artwork.title[lang]}
          </h2>

          <dl className="my-5 divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)] text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[var(--gallery-muted)]">{t.mAccession}</dt>
              <dd className="tabular-nums font-medium text-[var(--gallery-ink)]">
                {artwork.accession}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[var(--gallery-muted)]">{t.mArtist}</dt>
              <dd className="font-medium text-[var(--gallery-ink)]">
                Tóth Enikő Dóra
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[var(--gallery-muted)]">{t.mTech}</dt>
              <dd className="text-right font-medium text-[var(--gallery-ink)]">
                {artwork.medium[lang]}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[var(--gallery-muted)]">{t.mPrice}</dt>
              <dd className="text-right font-medium text-[var(--gallery-ink)]">
                {artwork.price[lang]}
              </dd>
            </div>
          </dl>

          <p className="mb-6 text-sm leading-relaxed text-[var(--gallery-muted)]">
            {artwork.desc[lang]}
          </p>

          <button
            type="button"
            onClick={() => onInquire(artwork)}
            className="w-full border border-[var(--gallery-bordeaux-solid)] bg-[var(--gallery-bordeaux-solid)] px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-[var(--gallery-bordeaux-hover)] hover:bg-[var(--gallery-bordeaux-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gallery-bordeaux)]"
          >
            {t.mBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
