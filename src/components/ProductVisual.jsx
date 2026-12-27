import React from 'react';

/**
 * Pure CSS + real calendar page mockup visuals for each variant.
 * Zero stock/AI clutter — buyers see the actual 2027 calendar art.
 */
export default function ProductVisual({
  variantId,
  coverImage,
  secondaryImage,
  tertiaryImage,
  featured = false,
}) {
  if (variantId === 'desk') {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#1e1f26] via-[#13151b] to-[#0e1014] p-6 ring-1 ring-white/10 ${
          featured ? 'h-[360px] sm:h-[430px]' : 'h-64'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(229,169,82,0.16),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-x-10 bottom-6 h-8 rounded-full bg-black/75 blur-xl" />

        {/* Desk Easel Tent Mockup */}
        <div
          className={`relative flex items-center justify-center transition duration-500 group-hover:-translate-y-1.5 ${
            featured ? 'scale-[0.82] sm:scale-100' : ''
          }`}
        >
          {/* Peeking inside month cards for depth on featured spotlight */}
          {featured && (
            <>
              <div className="absolute h-60 w-44 -translate-x-20 translate-y-2 -rotate-6 overflow-hidden rounded-[3px] bg-white p-[3px] opacity-70 shadow-2xl ring-1 ring-white/15 sm:h-72 sm:w-52 sm:-translate-x-24">
                <img
                  src={secondaryImage}
                  alt="August 2027 inside preview"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute h-60 w-44 translate-x-20 translate-y-2 rotate-6 overflow-hidden rounded-[3px] bg-white p-[3px] opacity-70 shadow-2xl ring-1 ring-white/15 sm:h-72 sm:w-52 sm:translate-x-24">
                <img
                  src={tertiaryImage}
                  alt="October 2027 inside preview"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </>
          )}

          <div className="relative z-10 flex flex-col items-center">
            {/* Wire-O rings */}
            <div className={`z-10 -mb-2 flex ${featured ? 'gap-3 sm:gap-3.5' : 'gap-2.5'}`}>
              {Array.from({ length: featured ? 9 : 7 }).map((_, i) => (
                <span
                  key={i}
                  className={`${
                    featured ? 'h-4 w-2' : 'h-3.5 w-1.5'
                  } rounded-full border border-zinc-400/70 bg-gradient-to-b from-zinc-200 to-zinc-600 shadow-sm`}
                />
              ))}
            </div>
            {/* Front Calendar Card */}
            <div
              className={`relative overflow-hidden rounded-sm bg-white p-[4px] shadow-[0_28px_60px_rgba(0,0,0,0.78)] ring-1 ring-white/25 ${
                featured ? 'h-64 w-[186px] sm:h-[312px] sm:w-[224px]' : 'h-44 w-32'
              }`}
            >
              <img
                src={coverImage}
                alt="2027 Desk Calendar"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Dark Easel Base Strip */}
            <div
              className={`-mt-1 rounded-b-md bg-gradient-to-b from-[#2f2924] to-[#191613] shadow-xl ring-1 ring-white/10 ${
                featured ? 'h-5 w-[204px] sm:h-6 sm:w-[244px]' : 'h-4 w-36'
              }`}
            />
          </div>
        </div>

        <span className="absolute right-3.5 bottom-3.5 rounded-full border border-[#e5a952]/30 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e5a952] backdrop-blur-sm">
          A5 Tabletop Easel
        </span>
      </div>
    );
  }

  if (variantId === 'wall') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#1e2028] to-[#0f1115] p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(229,169,82,0.12),transparent_60%)]" />
        {/* Wall Nail + Hanger Loop */}
        <div className="relative flex flex-col items-center transition duration-500 group-hover:-translate-y-1">
          <div className="h-2 w-2 rounded-full bg-zinc-300 shadow" />
          <div className="-mb-1.5 h-3.5 w-8 rounded-t-full border-x-2 border-t-2 border-zinc-400/80" />
          {/* Secondary sheet peeking */}
          <div className="absolute top-6 h-[196px] w-[142px] translate-x-3 rotate-2 overflow-hidden rounded-[2px] bg-white p-[3px] opacity-60 shadow-xl">
            <img
              src={secondaryImage}
              alt="Inside month preview"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Primary hanging wall calendar */}
          <div className="relative h-[200px] w-[144px] overflow-hidden rounded-[2px] bg-white p-[3px] shadow-[0_24px_50px_rgba(0,0,0,0.72)] ring-1 ring-white/25">
            {/* Wire-O top notch */}
            <div className="absolute inset-x-0 top-0 z-10 flex justify-center gap-2 bg-white/80 py-[2px]">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
              ))}
            </div>
            <img
              src={coverImage}
              alt="2027 Wall Calendar"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <span className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#e5a952] backdrop-blur-sm">
          A3 Hanging
        </span>
      </div>
    );
  }

  // Collector's Bundle
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#231f1a] via-[#171920] to-[#0f1115] p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(229,169,82,0.18),transparent_65%)]" />
      <div className="relative flex scale-90 items-end justify-center gap-1 transition duration-500 group-hover:-translate-y-1 sm:scale-100">
        {/* Back preview sheet */}
        <div className="-mr-12 mb-3 h-44 w-32 -rotate-6 overflow-hidden rounded-[2px] bg-white p-[3px] opacity-85 shadow-xl ring-1 ring-white/15">
          <img
            src={tertiaryImage}
            alt="Calendar month Varanasi"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        {/* Tall Wall Calendar */}
        <div className="relative z-10 h-48 w-[138px] overflow-hidden rounded-[2px] bg-white p-[3px] shadow-[0_24px_45px_rgba(0,0,0,0.75)] ring-1 ring-[#e5a952]/30">
          <img
            src={coverImage}
            alt="Wall Calendar Cover"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        {/* Smaller Desk Calendar in front */}
        <div className="relative z-20 -ml-10 flex flex-col items-center">
          <div className="h-32 w-24 overflow-hidden rounded-[2px] bg-white p-[2.5px] shadow-[0_18px_36px_rgba(0,0,0,0.85)] ring-1 ring-white/25">
            <img
              src={secondaryImage}
              alt="Desk Calendar Preview"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="-mt-0.5 h-2.5 w-28 rounded-b-sm bg-[#231f1b] shadow ring-1 ring-white/10" />
        </div>
      </div>
      <span className="absolute bottom-3 right-3 rounded-full border border-[#e5a952]/30 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#e5a952] backdrop-blur-sm">
        Wall + Desk
      </span>
    </div>
  );
}
