import { Briefcase, MessageCircle, ShieldCheck, ZoomIn } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact.js';

export function NfcCardSection({ profile, onInspectProduct }) {
  const waUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Hi ${profile.brandName}! I would like to ask about a Custom NFC Keychain (kids emergency contact / custom business logo).`
  );

  return (
    <section
      id="nfc"
      aria-labelledby="nfc-section-heading"
      className="scroll-mt-16 rounded-3xl border border-hairline bg-surface p-5 sm:p-6"
    >
      <div className="grid gap-6 md:grid-cols-[1.05fr_1fr] md:items-center">
        {/* Real NFC Keychain Product Photo */}
        <button
          type="button"
          onClick={onInspectProduct}
          className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-hairline bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src="/assets/aistudio/image_a6b6d910.png"
            alt="3D printed backpack-shaped NFC keychain reading Tap For Emergency Contact"
            referrerPolicy="no-referrer"
            style={{ objectPosition: 'center 52%' }}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 right-3 inline-flex min-h-8.5 items-center gap-1.5 rounded-xl bg-ink/80 px-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors group-hover:bg-ink">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View photo</span>
          </span>
        </button>

        {/* Simple Product Highlights */}
        <div>
          <h2 id="nfc-section-heading" className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Custom NFC Keychain
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            Skip paper and plastic cards. We print custom tap-to-connect keychains shaped around what you need—just clip it on and tap with any phone.
          </p>

          <div className="mt-4 divide-y divide-hairline border-y border-hairline">
            <div className="flex items-start gap-3 py-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDF0E7] text-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">Kids Emergency Contact</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                  Clip onto school bags so anyone can tap to reach parents right away.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-ink">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">Custom Business Logo</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                  Turn your brand or company logo into a keychain that shares your contact page.
                </p>
              </div>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11.5 w-full items-center justify-center gap-2 rounded-2xl bg-whatsapp px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ask about custom design</span>
          </a>
        </div>
      </div>
    </section>
  );
}
