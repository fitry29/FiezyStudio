import { useMemo, useState } from 'react';
import { MessageCircle, Shuffle, Volume2, VolumeX } from 'lucide-react';
import {
  FRAME_SWATCHES,
  KEYCAP_SWATCHES,
  playKeyClickSound,
  PRICE_PER_LETTER,
} from '../data/studioData.js';
import { buildWhatsAppUrl } from '../utils/contact.js';

const DEFAULT_CLASSIC_COLORS = [0, 1, 2, 3, 4, 5, 6, 7];
const DEFAULT_FLEXI_COLORS = [6, 5, 7, 4, 0, 3, 2, 1];

export function CustomKeycapBuilder({ profile }) {
  const [style, setStyle] = useState('classic');
  const [name, setName] = useState('FIEZY');
  const [frameIndex, setFrameIndex] = useState(0); // 0 = Bright Yellow
  const [colorIndices, setColorIndices] = useState(DEFAULT_CLASSIC_COLORS);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pressedIdx, setPressedIdx] = useState(null);
  const [clickCount, setClickCount] = useState(0);

  const letters = useMemo(() => {
    const cleaned = name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    return cleaned.length > 0 ? cleaned.split('') : ['A'];
  }, [name]);

  const activeFrame = FRAME_SWATCHES[frameIndex] ?? FRAME_SWATCHES[0];

  const handleStyleSwitch = (nextStyle) => {
    setStyle(nextStyle);
    if (nextStyle === 'flexi') {
      setFrameIndex(1); // Flexi Green
      setColorIndices(DEFAULT_FLEXI_COLORS);
      if (name === 'FIEZY') setName('UITMM');
    } else {
      setFrameIndex(0); // Bright Yellow
      setColorIndices(DEFAULT_CLASSIC_COLORS);
      if (name === 'UITMM') setName('FIEZY');
    }
    if (soundEnabled) playKeyClickSound(nextStyle);
  };

  const handleKeyPress = (index) => {
    setPressedIdx(index);
    setClickCount((c) => c + 1);
    if (soundEnabled) playKeyClickSound(style);

    setColorIndices((prev) => {
      const next = [...prev];
      next[index] = ((next[index] ?? 0) + 1) % KEYCAP_SWATCHES.length;
      return next;
    });

    window.setTimeout(() => {
      setPressedIdx((curr) => (curr === index ? null : curr));
    }, 120);
  };

  const handleShuffle = () => {
    if (soundEnabled) playKeyClickSound(style);
    setColorIndices((prev) =>
      prev.map((_, idx) => {
        const offset = Math.floor(Math.random() * KEYCAP_SWATCHES.length);
        return (idx + offset) % KEYCAP_SWATCHES.length;
      })
    );
  };

  const colorSummary = letters
    .map((char, idx) => `${char}: ${KEYCAP_SWATCHES[(colorIndices[idx] ?? 0) % KEYCAP_SWATCHES.length].name}`)
    .join(', ');

  const estimatedPrice = letters.length * PRICE_PER_LETTER;

  const waMessage = `Hi ${profile.brandName}! I'd like to order a custom ${
    style === 'classic' ? 'Classic Bar Clicker' : 'Articulated Flexi Clicker'
  }:\n• Text: ${letters.join('')}\n• Frame: ${activeFrame.name}\n• Keycaps: ${colorSummary} • Est. Price: RM ${estimatedPrice} (RM ${PRICE_PER_LETTER}/letter)`;

  const waOrderUrl = buildWhatsAppUrl(profile.whatsappNumber, waMessage);

  return (
    <section
      id="custom"
      aria-labelledby="custom-builder-heading"
      className="scroll-mt-16 rounded-3xl border border-hairline bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="custom-builder-heading" className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Preview Your Custom Clicker
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Type up to 8 letters and tap any keycap to test the click and cycle its color.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute click sound' : 'Enable click sound'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-canvas text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-hairline bg-canvas px-3 text-xs font-semibold text-ink whitespace-nowrap transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Style Switch & Name Input */}
      <div className="mt-5 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
        <div
          role="group"
          aria-label="Clicker housing style"
          className="grid grid-cols-2 rounded-xl bg-surface-muted p-1"
        >
          <button
            type="button"
            onClick={() => handleStyleSwitch('classic')}
            className={`min-h-9.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              style === 'classic'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Classic Bar
          </button>
          <button
            type="button"
            onClick={() => handleStyleSwitch('flexi')}
            className={`min-h-9.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              style === 'flexi'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Flexi Chain
          </button>
        </div>

        <label className="relative block">
          <span className="sr-only">Custom text (letters and numbers, up to 8 characters)</span>
          <input
            type="text"
            maxLength={8}
            value={name}
            onChange={(e) => setName(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
            placeholder="TYPE NAME (MAX 8)"
            className="h-11 w-full rounded-xl border border-hairline bg-canvas px-3.5 pr-16 text-sm font-semibold tracking-wider text-ink placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-muted/70 focus:border-accent focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
          />
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-muted tabular-nums">
            {name.length}/8
          </span>
        </label>
      </div>

      {/* Interactive Keycap Stage */}
      <div className="mt-5 flex min-h-42 flex-col items-center justify-center rounded-2xl bg-canvas px-4 py-7 sm:py-8">
        {style === 'classic' ? (
          <div className="flex flex-col items-center sm:flex-row">
            {/* Keychain loop: top on phone, left on larger screens */}
            <div
              className="mb-0.5 h-3 w-5 rounded-t-full border-2 border-b-0 sm:mb-0 sm:mr-0.5 sm:h-5 sm:w-3 sm:rounded-l-full sm:rounded-tr-none sm:border-b-2 sm:border-r-0"
              style={{ borderColor: activeFrame.edgeHex }}
              aria-hidden="true"
            />
            <div
              className="inline-flex flex-col items-center gap-1.5 rounded-[18px] p-2 shadow-sm transition-colors sm:flex-row sm:p-2.5"
              style={{
                backgroundColor: activeFrame.hex,
                boxShadow: `0 5px 0 ${activeFrame.edgeHex}, 0 10px 18px -8px rgba(0,0,0,0.22)`,
              }}
            >
              {letters.map((char, idx) => {
                const swatch = KEYCAP_SWATCHES[(colorIndices[idx] ?? 0) % KEYCAP_SWATCHES.length];
                const isPressed = pressedIdx === idx;
                return (
                  <button
                    key={`${idx}-${char}`}
                    type="button"
                    onClick={() => handleKeyPress(idx)}
                    data-pressed={isPressed}
                    title={`Tap to change ${char} (${swatch.name})`}
                    aria-label={`Letter ${char}, color ${swatch.name}. Tap to click and change color.`}
                    className={`keycap-press relative flex items-center justify-center rounded-[11px] font-display font-bold select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      letters.length >= 7
                        ? 'h-11 w-11 text-lg sm:h-11 sm:w-11 sm:text-lg'
                        : 'h-12 w-12 text-xl sm:h-13 sm:w-13 sm:text-2xl'
                    }`}
                    style={{
                      backgroundColor: swatch.hex,
                      color: swatch.textHex,
                      boxShadow: isPressed
                        ? `0 1px 0 ${swatch.edgeHex}, inset 0 1px 0 rgba(255,255,255,0.28)`
                        : `0 4px 0 ${swatch.edgeHex}, inset 0 1px 0 rgba(255,255,255,0.35)`,
                    }}
                  >
                    {char}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="inline-flex flex-col items-center justify-center sm:flex-row sm:flex-wrap sm:gap-y-4">
            {/* Top loop for vertical phone preview */}
            <div
              className="mb-0.5 h-3 w-4 rounded-t-full border-2 border-b-0 sm:hidden"
              style={{ borderColor: activeFrame.edgeHex }}
              aria-hidden="true"
            />
            {letters.map((char, idx) => {
              const swatch = KEYCAP_SWATCHES[(colorIndices[idx] ?? 0) % KEYCAP_SWATCHES.length];
              const isPressed = pressedIdx === idx;
              const tilt = idx % 2 === 0 ? '-rotate-3' : 'rotate-3';
              return (
                <div key={`${idx}-${char}`} className="flex flex-col items-center sm:flex-row">
                  {idx > 0 && (
                    <div
                      className="z-0 -my-0.5 h-2.5 w-3.5 rounded-full sm:my-0 sm:-mx-0.5 sm:h-3.5 sm:w-2.5"
                      style={{
                        backgroundColor: activeFrame.hex,
                        boxShadow: `0 2px 0 ${activeFrame.edgeHex}`,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`relative z-10 rounded-[14px] p-1.5 transition-transform ${tilt}`}
                    style={{
                      backgroundColor: activeFrame.hex,
                      boxShadow: `0 4px 0 ${activeFrame.edgeHex}, 0 8px 14px -8px rgba(0,0,0,0.24)`,
                      clipPath: 'polygon(22% 0%, 78% 0%, 100% 22%, 100% 78%, 78% 100%, 22% 100%, 0% 78%, 0% 22%)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleKeyPress(idx)}
                      data-pressed={isPressed}
                      title={`Tap to change ${char} (${swatch.name})`}
                      aria-label={`Flexi letter ${char}, color ${swatch.name}. Tap to click and change color.`}
                      className={`keycap-press flex items-center justify-center font-display font-bold select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                        letters.length >= 7
                          ? 'h-10 w-10 text-base sm:h-10 sm:w-10 sm:text-base'
                          : 'h-11 w-11 text-lg sm:h-12 sm:w-12 sm:text-xl'
                      }`}
                      style={{
                        backgroundColor: swatch.hex,
                        color: swatch.textHex,
                        clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)',
                        boxShadow: isPressed
                          ? `inset 0 2px 4px rgba(0,0,0,0.2)`
                          : `inset 0 0 0 2px rgba(255,255,255,0.65)`,
                      }}
                    >
                      {char}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-ink-muted tabular-nums">
          Tap any keycap to cycle colors · {clickCount} {clickCount === 1 ? 'click' : 'clicks'} tested
        </p>
      </div>

      {/* Frame Color Selector */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink-muted mr-1">Housing frame</span>
          {FRAME_SWATCHES.map((frame, idx) => {
            const active = idx === frameIndex;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => {
                  setFrameIndex(idx);
                  if (soundEnabled) playKeyClickSound(style);
                }}
                aria-label={`Select ${frame.name} frame`}
                title={frame.name}
                className={`h-8 w-8 rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-surface' : 'hover:scale-105'
                }`}
                style={{
                  backgroundColor: frame.hex,
                  border: '1px solid rgba(0,0,0,0.14)',
                }}
              />
            );
          })}
        </div>

        <span className="text-xs text-ink-muted tabular-nums">
          {letters.length} {letters.length === 1 ? 'key' : 'keys'} · {activeFrame.name} · Est. Price: RM {estimatedPrice}
        </span>
      <p className="mt-2.5 text-xs text-ink-muted">Color is while stock last.</p>
      </div>
      
      {/* WhatsApp Action Bar */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-ink">
        Total: RM {estimatedPrice} (RM 4 per letter)
        </p>
        <p className="text-xs leading-relaxed text-ink-muted">
          Sends your exact letters, frame, and keycap colors straight to WhatsApp.
        </p>
        <a
          href={waOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11.5 shrink-0 items-center justify-center gap-2 rounded-2xl bg-accent px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-all hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
