import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, MapPin, ShoppingBag } from 'lucide-react';

export default function GalleryLightbox({
  pages,
  activeIndex,
  onClose,
  onChangeIndex,
  onOrderClick,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < pages.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % pages.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + pages.length) % pages.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, pages.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const page = pages[activeIndex];
  const prev = () => onChangeIndex((activeIndex - 1 + pages.length) % pages.length);
  const next = () => onChangeIndex((activeIndex + 1) % pages.length);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[#060708]/95 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${page.label}`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5a952]">
              {String(activeIndex + 1).padStart(2, '0')} / {pages.length}
            </span>
            <span className="text-white/25">•</span>
            <h3 className="truncate font-display text-xl font-medium text-[#f5f3ee] sm:text-2xl">
              {page.label}
            </h3>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#9ca0a8] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e5a952]/80" />
            <span className="truncate">{page.location}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOrderClick();
            }}
            className="hidden items-center gap-1.5 rounded-full bg-[#e5a952] px-4 py-2 text-xs font-semibold text-[#0b0c0e] transition hover:bg-[#efc072] sm:inline-flex"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Order Calendar
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f5f3ee] transition hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-14"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="Previous page"
          className="absolute left-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:border-[#e5a952]/60 hover:bg-black/80 sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex max-h-full max-w-full flex-col items-center justify-center gap-3">
          <img
            key={page.image}
            src={page.image}
            alt={`${page.label} — ${page.location}`}
            className="max-h-[65vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-[0_30px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/15 animate-scale-up sm:max-h-[72vh]"
          />
          {page.note && (
            <p className="max-w-xl text-center text-xs text-[#9ca0a8] sm:text-sm">{page.note}</p>
          )}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next page"
          className="absolute right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:border-[#e5a952]/60 hover:bg-black/80 sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div
        className="border-t border-white/10 bg-black/40 px-4 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-start gap-2 overflow-x-auto no-scrollbar sm:justify-center">
          {pages.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              className={`group relative h-14 w-10 shrink-0 overflow-hidden rounded border transition ${
                idx === activeIndex
                  ? 'border-[#e5a952] ring-2 ring-[#e5a952]/40 scale-105'
                  : 'border-white/10 opacity-55 hover:opacity-100'
              }`}
              title={`${p.label} — ${p.location}`}
            >
              <img
                src={p.thumb || p.image}
                alt={p.label}
                className="h-full w-full bg-white object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
