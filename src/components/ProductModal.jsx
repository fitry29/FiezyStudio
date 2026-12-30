import { useEffect, useState } from 'react';
import { MessageCircle, X, ZoomIn, ZoomOut } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact.js';

export function ProductModal({ item, profile, onClose }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const waUrl = buildWhatsAppUrl(profile.whatsappNumber, item.waPrompt);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface sm:rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-hairline sm:hidden" aria-hidden="true" />

        {/* Close trigger */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3.5 top-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm backdrop-blur-xs transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {item.imageSrc && (
          <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-muted sm:rounded-t-3xl">
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              referrerPolicy="no-referrer"
              onClick={() => setZoomed((z) => !z)}
              className={`h-full w-full cursor-pointer object-cover transition-transform duration-300 ${
                zoomed ? 'scale-150' : 'scale-100'
              }`}
              style={{ objectPosition: item.imageObjectPosition ?? 'center' }}
            />
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="absolute bottom-3 right-3 inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-ink/80 px-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-ink"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom photo</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="p-5 sm:p-6">
          <p className="flex items-center gap-2 text-xs text-ink-muted">
            <span>{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-ink tabular-nums">{item.priceLabel}</span>
          </p>

          <h3 id="product-modal-title" className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ink/85">{item.description}</p>

          <ul className="mt-4 space-y-2 border-t border-hairline pt-4">
            {item.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-ink-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-hairline bg-canvas px-5 py-3 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
