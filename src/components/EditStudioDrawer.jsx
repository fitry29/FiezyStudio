import { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';

export function EditStudioDrawer({
  open,
  profile,
  onClose,
  onSave,
  onReset,
}) {
  const [draft, setDraft] = useState(profile);

  useEffect(() => {
    if (open) setDraft(profile);
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...draft,
      brandName: draft.brandName.trim() || profile.brandName,
      whatsappNumber: draft.whatsappNumber.trim(),
      tiktokHandle: draft.tiktokHandle.trim(),
      tiktokUrl: draft.tiktokUrl.trim(),
      threadsHandle: draft.threadsHandle.trim(),
      threadsUrl: draft.threadsUrl.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-studio-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-hairline sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <h3 id="edit-studio-title" className="font-display text-xl font-bold tracking-tight text-ink">
              Edit Studio Info
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Update your brand name, WhatsApp number, and social handles. Saved on this device.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors hover:bg-hairline"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">Brand name</span>
              <input
                type="text"
                value={draft.brandName}
                onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">WhatsApp number</span>
              <input
                type="tel"
                value={draft.whatsappNumber}
                onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
                placeholder="60123456789"
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink tabular-nums focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink">Tagline</span>
            <input
              type="text"
              value={draft.tagline}
              onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
              className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink">Short bio</span>
            <textarea
              rows={2}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-canvas p-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">Location</span>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">Schedule / booth label</span>
              <input
                type="text"
                value={draft.boothHours}
                onChange={(e) => setDraft({ ...draft, boothHours: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">TikTok handle</span>
              <input
                type="text"
                value={draft.tiktokHandle}
                onChange={(e) => setDraft({ ...draft, tiktokHandle: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">TikTok link</span>
              <input
                type="url"
                value={draft.tiktokUrl}
                onChange={(e) => setDraft({ ...draft, tiktokUrl: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">Threads handle</span>
              <input
                type="text"
                value={draft.threadsHandle}
                onChange={(e) => setDraft({ ...draft, threadsHandle: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink">Threads link</span>
              <input
                type="url"
                value={draft.threadsUrl}
                onChange={(e) => setDraft({ ...draft, threadsUrl: e.target.value })}
                className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink">Footer note</span>
            <input
              type="text"
              value={draft.customNote}
              onChange={(e) => setDraft({ ...draft, customNote: e.target.value })}
              className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
            />
          </label>

          <div className="flex flex-col-reverse gap-2.5 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset defaults</span>
            </button>

            <button
              type="submit"
              className="inline-flex min-h-11.5 items-center justify-center gap-2 rounded-2xl bg-accent px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Save changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
