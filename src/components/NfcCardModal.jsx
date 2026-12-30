import { useEffect } from 'react';
import { Check, Copy, MessageCircle, Share2, X } from 'lucide-react';
import { buildWhatsAppUrl, getShareUrl } from '../utils/contact.js';

export function NfcCardModal({
  open,
  profile,
  copied,
  onClose,
  onCopyLink,
  onNativeShare,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const pageUrl = getShareUrl();
  const waUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Hi ${profile.brandName}! I found your page and would love to order.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-t-3xl bg-surface p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-hairline sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="share-modal-title" className="font-display text-xl font-bold tracking-tight text-ink">
              Share {profile.brandName}
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Send this page link to friends, parents, or customers
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share sheet"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors hover:bg-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Link Preview */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-hairline bg-canvas p-3">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-hairline bg-surface-muted">
            <img
              src="/assets/aistudio/image_a6b6d910.png"
              alt="Custom NFC keychain preview"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              style={{ objectPosition: 'center 52%' }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-bold text-ink">{profile.brandName}</p>
            <p className="truncate text-xs text-ink-muted">
              {profile.tiktokHandle} · {profile.threadsHandle}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-hairline bg-canvas px-3 py-2.5">
          <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink-muted tabular-nums">
            {pageUrl}
          </span>
          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 text-xs font-semibold text-ink whitespace-nowrap transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-whatsapp" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11.5 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onNativeShare}
            className="inline-flex min-h-11.5 items-center justify-center gap-2 rounded-2xl border border-hairline bg-canvas px-4 text-xs font-semibold text-ink whitespace-nowrap transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Share page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
