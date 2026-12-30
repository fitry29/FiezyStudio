import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_TABS, PRODUCTS } from '../data/studioData.js';

function StudioIllustration({ variant }) {
  if (variant === 'figure') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-6 text-ink">
        <svg viewBox="0 0 180 140" className="h-32 w-auto" aria-hidden="true">
          <ellipse cx="90" cy="118" rx="44" ry="9" fill="#DCDBD2" />
          <rect x="64" y="64" width="52" height="50" rx="22" fill="#EA6A1F" />
          <rect x="60" y="34" width="60" height="44" rx="20" fill="#F3DFC1" />
          <circle cx="78" cy="54" r="4" fill="#191918" />
          <circle cx="102" cy="54" r="4" fill="#191918" />
          <path d="M84 62 Q90 67 96 62" stroke="#191918" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <rect x="68" y="22" width="14" height="18" rx="7" fill="#7AC4E6" />
          <rect x="98" y="22" width="14" height="18" rx="7" fill="#2A7A4B" />
          <rect x="74" y="80" width="32" height="20" rx="8" fill="#FFFFFF" fillOpacity="0.28" />
        </svg>
        <span className="mt-2 text-xs font-medium text-ink-muted">Made-to-order figure preview</span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-6 text-ink">
      <svg viewBox="0 0 180 140" className="h-32 w-auto" aria-hidden="true">
        <circle cx="90" cy="24" r="10" fill="none" stroke="#8C8A80" strokeWidth="3.5" />
        <line x1="90" y1="34" x2="90" y2="48" stroke="#8C8A80" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="44" y="50" width="44" height="44" rx="14" fill="#7AC4E6" transform="rotate(-8 66 72)" />
        <rect x="48" y="53" width="36" height="36" rx="10" fill="#FFFFFF" fillOpacity="0.22" transform="rotate(-8 66 72)" />
        <text x="66" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif" transform="rotate(-8 66 72)">
          F
        </text>
        <rect x="90" y="56" width="44" height="44" rx="14" fill="#F5CBD2" transform="rotate(7 112 78)" />
        <circle cx="105" cy="76" r="2.8" fill="#191918" transform="rotate(7 112 78)" />
        <circle cx="119" cy="76" r="2.8" fill="#191918" transform="rotate(7 112 78)" />
        <path d="M108 84 Q112 88 116 84" stroke="#191918" strokeWidth="2.2" strokeLinecap="round" fill="none" transform="rotate(7 112 78)" />
      </svg>
      <span className="mt-2 text-xs font-medium text-ink-muted">Custom tag &amp; charm preview</span>
    </div>
  );
}

export function ProductGallery({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [failedImages, setFailedImages] = useState({});

  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-16 rounded-3xl border border-hairline bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="gallery-heading" className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Product Gallery
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Tap any piece to view close-up details and send a WhatsApp inquiry.
          </p>
        </div>
        <span className="text-xs font-medium text-ink-muted tabular-nums">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              aria-pressed={isActive}
              className={`min-h-9.5 shrink-0 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? 'bg-ink text-white'
                  : 'bg-surface-muted text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visibleProducts.map((item) => {
          const showPhoto = Boolean(item.imageSrc) && !failedImages[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas text-left transition-all hover:border-ink/25 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-muted">
                {showPhoto ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    style={{ objectPosition: item.imageObjectPosition ?? 'center' }}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <StudioIllustration variant={item.illustrationVariant} />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{item.categoryLabel}</span>
                  <span className="tabular-nums font-medium text-ink">{item.priceLabel}</span>
                </div>

                <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-ink">
                  {item.title}
                </h3>

                <p className="mt-1 flex-1 text-xs leading-relaxed text-ink-muted">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5 text-xs font-semibold text-ink">
                  <span>View details</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
