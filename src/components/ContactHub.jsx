import {
  ArrowUpRight,
  Keyboard,
  MessageCircle,
  Nfc,
  SlidersHorizontal,
} from 'lucide-react';
import { buildWhatsAppUrl, normalizePhone } from '../utils/contact.js';
import { ThreadsIcon, TikTokIcon } from './SocialIcons.jsx';

export function ContactHub({
  profile,
  onJumpToNfc,
  onJumpToCustom,
  onOpenEditor,
}) {
  const formattedNumber = normalizePhone(profile.whatsappNumber)
    ? `+${normalizePhone(profile.whatsappNumber)}`
    : 'Set WhatsApp number';

  const whatsappDirectUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Hi ${profile.brandName}! I found your page and would love to ask about your 3D-printed clickers and custom keychains.`
  );

  return (
    <section
      id="home"
      aria-label="Business profile and contact links"
      className="scroll-mt-16 rounded-3xl border border-hairline bg-surface p-5 sm:p-6"
    >
      {/* Profile Identity Header */}
      <div className="flex items-start gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-hairline bg-surface-muted">
          <img
            src="/assets/aistudio/image_5632b446.png"
            alt={`${profile.brandName} yellow custom name clicker`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[26px]">
            {profile.brandName}
          </h1>
          <p className="mt-1 text-sm font-medium leading-snug text-ink-muted">
            {profile.tagline}
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted">
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.boothHours}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-ink/85">{profile.bio}</p>

      {/* Primary WhatsApp Action */}
      <div className="mt-5">
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all hover:bg-whatsapp-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </a>
      </div>

      {/* Linktree-Style Contact Rows */}
      <div className="mt-5 divide-y divide-hairline border-t border-hairline">
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-15 items-center gap-3.5 py-3 transition-colors hover:bg-canvas/70 -mx-2 px-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EC] text-whatsapp">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">Chat on WhatsApp</span>
            <span className="block truncate text-xs text-ink-muted tabular-nums">
              {formattedNumber} · Orders &amp; inquiries
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </a>

        <a
          href={profile.tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-15 items-center gap-3.5 py-3 transition-colors hover:bg-canvas/70 -mx-2 px-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
            <TikTokIcon className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">TikTok</span>
            <span className="block truncate text-xs text-ink-muted">
              {profile.tiktokHandle} · Sound tests &amp; booth clips
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </a>

        <a
          href={profile.threadsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-15 items-center gap-3.5 py-3 transition-colors hover:bg-canvas/70 -mx-2 px-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-ink">
            <ThreadsIcon className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">Threads</span>
            <span className="block truncate text-xs text-ink-muted">
              {profile.threadsHandle} · Drops &amp; weekend schedules
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </a>

        <button
          type="button"
          onClick={onJumpToCustom}
          className="group flex min-h-15 w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-canvas/70 -mx-2 px-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF0E7] text-accent">
            <Keyboard className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">Build Custom Name Clicker</span>
            <span className="block truncate text-xs text-ink-muted">
              Preview letters &amp; colors before ordering
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onJumpToNfc}
          className="group flex min-h-15 w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-canvas/70 -mx-2 px-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-ink">
            <Nfc className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-ink">Custom NFC Keychains</span>
            <span className="block truncate text-xs text-ink-muted">
              Kids emergency contact &amp; business logos
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Studio Info Utility Row */}
      {/* <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3.5">
        <span className="text-xs text-ink-muted">{profile.customNote}</span>
        <button
          type="button"
          onClick={onOpenEditor}
          className="ml-3 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-muted whitespace-nowrap transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit info</span>
        </button>
      </div> */}
    </section>
  );
}
