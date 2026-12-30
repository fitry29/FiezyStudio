import { Share2 } from 'lucide-react';

export function TopBar({ brandName, onShareClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-14">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {brandName}
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-muted lg:flex" aria-label="Primary navigation">
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline hover:underline-offset-4"
          >
            Contact
          </a>
          <a
            href="#custom"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline hover:underline-offset-4"
          >
            Custom Builder
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline hover:underline-offset-4"
          >
            Gallery
          </a>
          <a
            href="#nfc"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline hover:underline-offset-4"
          >
            NFC Keychain
          </a>
        </nav>

        <button
          type="button"
          onClick={onShareClick}
          className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-hairline bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:border-ink/25 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Share</span>
        </button>
      </div>
    </header>
  );
}
