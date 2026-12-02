import React, { useEffect, useState } from 'react';
import { ArrowRight, ImageOff } from 'lucide-react';
import { TRANSLATIONS } from '../data/galleryData';
import { Artwork, Language } from '../types/gallery';

interface ArtworkCardProps {
  artwork: Artwork;
  lang: Language;
  allowWide?: boolean;
  onOpenModal: (artwork: Artwork) => void;
  onInquire: (artwork: Artwork) => void;
  className?: string;
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  lang,
  allowWide = false,
  onOpenModal,
  onInquire,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    setImgError(false);
  }, [artwork.imageSrc]);

  return (
    <article
      className={`flex flex-col ${
        allowWide && artwork.wide ? 'md:col-span-2' : ''
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => onOpenModal(artwork)}
        aria-label={`${artwork.title[lang]} — ${artwork.medium[lang]}`}
        className={`group relative mb-3.5 flex w-full cursor-pointer items-center justify-center border border-transparent bg-[var(--gallery-surface-alt)] p-4 transition-colors duration-200 hover:border-[var(--gallery-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gallery-bordeaux)] ${
          allowWide && artwork.wide
            ? 'aspect-[4/3] md:aspect-[16/10]'
            : 'aspect-[4/5]'
        }`}
      >
        {!imgError ? (
          <img
            src={artwork.imageSrc}
            alt={`${artwork.title[lang]} — Tóth Enikő Dóra`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center border border-[var(--gallery-bordeaux)]/25 bg-[var(--gallery-bg)] px-4 text-center">
            <ImageOff
              className="mb-2 h-6 w-6 text-[var(--gallery-bordeaux)]"
              aria-hidden="true"
            />
            <span className="font-serif-display text-lg text-[var(--gallery-ink)]">
              {artwork.title[lang]}
            </span>
            <span className="mt-1 text-xs text-[var(--gallery-muted)]">
              {artwork.medium[lang]}
            </span>
          </div>
        )}
      </button>

      <div className="mb-1 flex items-center gap-2 text-xs text-[var(--gallery-muted)]">
        <span className="uppercase tracking-[0.1em] text-[var(--gallery-bordeaux)]">
          {artwork.catTxt[lang]}
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{artwork.accession}</span>
      </div>

      <h3 className="font-serif-display text-2xl text-[var(--gallery-ink)]">
        {artwork.title[lang]}
      </h3>

      <p className="mb-3 mt-0.5 text-[13px] text-[var(--gallery-muted)]">
        {artwork.medium[lang]}
      </p>

      <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-[var(--gallery-rule)] pt-2.5 text-[13px] text-[var(--gallery-muted)]">
        <span>{artwork.price[lang]}</span>
        <button
          type="button"
          onClick={() => onInquire(artwork)}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-b border-[var(--gallery-bordeaux)] pb-0.5 font-medium text-[var(--gallery-bordeaux)] transition-colors duration-150 hover:border-[var(--gallery-ink)] hover:text-[var(--gallery-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gallery-bordeaux)]"
        >
          <span>{t.inqShort}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
