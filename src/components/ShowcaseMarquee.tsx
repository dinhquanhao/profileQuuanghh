import { useState } from 'react';
import { MARQUEE_TECH_ITEMS, MARQUEE_VISUAL_ITEMS } from '../data/portfolioData';
import { GenerativeProjectArt } from './GenerativeProjectArt';

function MarqueeCardMedia({
  image,
  title,
  artTheme,
}: {
  image?: string;
  title: string;
  artTheme: (typeof MARQUEE_VISUAL_ITEMS)[number]['artTheme'];
}) {
  const [imgErr, setImgErr] = useState(false);

  if (image && !imgErr) {
    return (
      <img
        src={image}
        alt={title}
        loading="lazy"
        onError={() => setImgErr(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }
  return <GenerativeProjectArt theme={artTheme} />;
}

export function ShowcaseMarquee() {
  const visualTrack = [...MARQUEE_VISUAL_ITEMS, ...MARQUEE_VISUAL_ITEMS];
  const techTrack = [...MARQUEE_TECH_ITEMS, ...MARQUEE_TECH_ITEMS];

  return (
    <section
      aria-label="Trưng bày sản phẩm và công nghệ"
      className="marquee-track-group relative overflow-hidden border-b border-white/[0.08] bg-[#050507] py-16 lg:py-22"
    >
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
          04 / VISUAL SHOWCASE
        </p>
      </div>

      {/* Row 1: Visual Mockups & Generative Cards */}
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee-left gap-5 px-2.5">
          {visualTrack.map((card, index) => (
            <div
              key={`${card.id}-${index}`}
              className="w-[290px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-4 transition-colors hover:border-[#3B82F6]/60 sm:w-[340px]"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[#06B6D4]">
                <span>{card.code}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              </div>

              <div className="mt-3 aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08]">
                <MarqueeCardMedia
                  image={card.image}
                  title={card.title}
                  artTheme={card.artTheme}
                />
              </div>

              <h3 className="font-display mt-3.5 text-base font-bold text-[#F8FAFC]">
                {card.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#94A3B8]">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Technologies & Tools Strip */}
      <div className="marquee-mask mt-8 overflow-hidden border-y border-white/[0.08] bg-[#0B0E14]/60 py-4">
        <div className="flex w-max animate-marquee-right items-center gap-6">
          {techTrack.map((tag, idx) => (
            <div key={`${tag}-${idx}`} className="flex items-center gap-6">
              <span className="font-mono text-sm font-semibold tracking-[0.16em] text-[#94A3B8] transition-colors hover:text-[#06B6D4]">
                {tag}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
