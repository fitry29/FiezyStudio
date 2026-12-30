# Fiezy 3D — Mobile Contact Hub & Product Gallery

A mobile-first, Linktree-style business contact website designed for instant NFC card taps, showcasing your real 3D-printed clickers and articulated flexi clickers alongside one-tap WhatsApp, TikTok, and Threads contact actions.

## User Review & Critical Decisions

> [!IMPORTANT] Please review the brand name, palette, and contact defaults below before approving. Once you click **Proceed**, I will build the complete working site using your two uploaded product photos.

- **Real Product Photos Integrated**: Your two booth photos will be featured prominently as the anchor items in the gallery—the yellow 5-key **FIEZY Name Clicker** and the articulated **Green Flexi Clicker (UITMM)**.
- **Brand Name (Open Default)**: Using **Fiezy 3D** based on the wooden tray and featured keychain in your photo. Easy to rename directly inside the app's contact config or editor later.
- **Additional Product Categories**: Since Figures and Cute Keychains do not have uploaded photos yet, the gallery will include category tabs for **All**, **Clickers**, **Flexi Clickers**, **Figures**, and **Cute Keychains**. Clickers and Flexi Clickers will display your real photos, while Figures and Cute Keychains will use clean, honest tactile product cards ready for your future photos (without inventing fake stock photos).
- **Contact & Social Links (Open Defaults)**: Placeholder WhatsApp number, TikTok handle, and Threads handle will be wired with real deep links (`https://wa.me/...`, `https://tiktok.com/...`, `https://threads.net/...`), plus a quick **Edit Studio Details** drawer (saved in browser storage) so you can paste your real links anytime.

---

## 1. Overview & Core Concept

- **What It Does**: A fast-loading digital business card and mini product showcase built specifically for customers who tap your custom NFC card at pop-up booths, markets, or events. Visitors land immediately on your brand identity, instant contact links, save-to-phone contact button, and visual product gallery.
- **Target Audience / Persona**: Walk-up booth visitors, keychain gift shoppers, and TikTok/Threads followers on smartphones (`375px–430px` viewports) who want to see your custom 3D-printed creations and message you on WhatsApp in under 10 seconds.
- **Key Value**: Turns every physical NFC tap into a frictionless conversation—combining a clean Linktree contact hub, a real photo gallery of your clickers and flexi clickers, and a fun custom-name clicker inquiry sent straight to WhatsApp.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Instant NFC Tap Arrival**: Client taps your physical NFC card and lands straight on a crisp, thumb-friendly profile header with your featured FIEZY clicker visual, short studio tagline, and two immediate primary actions: **WhatsApp Order** and **Save Contact (.vcf)**.
2. **One-Tap Social Hub (Linktree Style)**: Stacked, full-width tactile link rows (`56px–64px` tall, easy thumb reach) connecting directly to **WhatsApp**, **TikTok**, **Threads**, and **Custom Order Inquiry**, each with clear labels, handles, and instant tap feedback.
3. **Interactive Custom Clicker Builder**: Inspired by your wooden keycap sorting bar, visitors can type a custom name (up to 8 letters, e.g., `FIEZY`, `ALIF`, `SITI`), choose **Classic Clicker** or **Articulated Flexi**, pick keycap colors pulled from your actual palette (Sky Blue, Mocha, Cream, Tangerine, Forest Green, Blush Pink, Emerald), see a live clickable keycap preview that plays a subtle press animation, and tap **Order This on WhatsApp** to send their exact design pre-filled.
4. **Product Gallery & Lightbox**: Filterable showcase using **All / Clickers / Flexi Clickers / Figures / Cute Keychains** buttons. Tapping either real photo opens a clean bottom sheet / detail modal with close-up zoom, category details, and a direct WhatsApp inquiry button for that exact style.
5. **NFC Card & Share Sheet**: A dedicated **Share / NFC Card** sheet displays a styled digital preview of your tap card, one-tap **Copy Profile Link** (to program onto NTAG213/215 NFC cards or share on socials), a **Download vCard (.vcf)** button so iPhone and Android visitors save your contact instantly, and a live link preview showing how NFC tags launch the page (including an optional `?source=nfc` welcome toast).

### Visual Identity & Theme

- **Aesthetic Direction**: **Tactile Maker Studio** — playful, clean, and physically grounded like matte 3D-printed PLA keycaps resting on a crisp daylight desk. No dark neon gamer styling, no clutter, no fake badges.
- **Color Palette & Mood** *(60-30-10 discipline, pulled directly from your real product photos)*:
  - *60% Dominant Neutral Canvas*: Soft daylight off-white (`#F7F7F5`) for easy outdoor booth readability.
  - *30% Structural Surfaces*: Crisp studio white cards (`#FFFFFF`) with subtle hairline borders (`#E6E5E0`) and rich charcoal ink (`#191918` primary text, `#5E5D58` muted metadata) for strong WCAG AA contrast.
  - *10% Accent Budget*: Tactile Tangerine (`#EA6A1F`, matched to the orange **Z** keycap) for primary buttons and active highlights, complemented subtly by Keycap Forest (`#1F6A45`) for WhatsApp action accents and Bright Flexi Green / Sky Blue strictly inside the interactive keycap previewer.
- **Typography & Hierarchy**:
  - *Display / Headings*: **Bricolage Grotesque** (SemiBold/Bold) — warm, quirky, slightly chunky character that echoes rounded 3D-printed letter keycaps while staying super crisp.
  - *Body & Controls*: **Plus Jakarta Sans** (Regular/Medium/SemiBold) — effortless mobile legibility at `15px–16px`.
  - *Numbers & Counts*: Tabular figures (`tabular-nums`) for prices, letter counts, and NFC details.
- **Responsive Layout & Spatial Math**:
  - *Mobile (`375px–430px`)*: Single-column natural thumb-zone flow with generous `16px–20px` outer padding, minimum `48px` primary button height, and a compact fixed bottom navigation bar (`Home · Gallery · Custom · NFC`) capped well under 15% of viewport height.
  - *Desktop / Tablet (`1024px–1440px`)*: Expands gracefully into a balanced 2-column studio layout (sticky profile & Linktree contact column on the left; interactive keycap customizer, filterable product gallery, and NFC tap card preview on the right) rather than floating a narrow strip in empty space.
- **Anti-Clutter Restraint**:
  - Static metadata uses clean unboxed text separated by `·` (no pill badge clutter).
  - Top bar stays calm and single-line with your studio wordmark and one quick share action.
  - Subtle, fast micro-interactions (`<= 180ms`): keycap press bounce (`translateY(2px)` + opacity/transform), smooth sheet slide-ups, and clean copy confirmation toasts.

---

## 3. Key Product Decisions & Trade-Offs

- **Direct Use of Real Booth Photos**
  - *Chosen Approach*: Embed both uploaded booth images directly as the featured Clicker and Flexi Clicker showcase cards.
  - *Why*: Authentic hand-held photos build far more trust with local buyers than synthetic renders and immediately prove the real finish of your keycaps and hinges.
  - *Alternatives Considered*: Replacing them with AI-generated mockups was rejected since you already supplied genuine product photos and explicitly did not request image generation.
- **Instant WhatsApp Pre-Filled Custom Orders**
  - *Chosen Approach*: An interactive keycap previewer builds a formatted WhatsApp message containing the client's chosen text, style (Classic vs. Flexi), and keycap colors.
  - *Why*: Your booth setup relies on pick-and-choose letter keycaps; letting online/NFC visitors preview their word cuts back-and-forth messaging and speeds up sales.
  - *Alternatives Considered*: Full e-commerce checkout/cart was skipped so customers can order directly via WhatsApp just like your current workflow.
- **Zero-Login Local Studio Customization**
  - *Chosen Approach*: Keep all contact links, WhatsApp number, studio bio, and sample catalog defaults in client-side state persisted to `localStorage`, editable via an unobtrusive **Edit Info** drawer.
  - *Why*: NFC visitors need zero-latency access with no login walls. You can tweak your real WhatsApp number and social handles right inside the preview.
  - *Note*: If you later want edits synced across all visitors' phones in real time, a cloud database can be added as a follow-up step.
- **Standard vCard (.vcf) Contact Integration**
  - *Chosen Approach*: Generate a downloadable `.vcf` file in the browser containing business name, phone/WhatsApp, website link, and social handles, plus a clean NFC URL scheme (`?ref=nfc`) to detect card taps and greet visitors warmly.
  - *Why*: Works reliably across both iOS and Android browsers with zero native app install required.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Hierarchy

```text
┌────────────────────────────────────────────────────────────────────┐
│                     Studio Data & Browser State                    │
│  profile config · social links · gallery items · localStorage sync │
└─────────────────────────────────┬──────────────────────────────────┘
                                  │
                                  ▼
┌────────────────────────────────────────────────────────────────────┐
│                      App Shell & Navigation                        │
│   Compact Top Bar (Brand + Share)  │  Mobile Bottom Tab Bar        │
│   Responsive 2-Col Desktop Grid    │  (Home / Gallery / Custom /   │
│   NFC Arrival Banner (?ref=nfc)    │   NFC Card)                   │
└─────────┬───────────────┬───────────────────┬──────────────────────┘
          │               │                   │
          ▼               ▼                   ▼
┌─────────────────┐ ┌───────────────┐ ┌──────────────────────────────┐
│ Contact Hub     │ │ Product       │ │ Interactive Modals & Tools   │
│ (Linktree View) │ │ Gallery View  │ │                              │
│                 │ │               │ │ · Custom Name Keycap Builder │
│ · Brand Hero    │ │ · Filter Tabs │ │   (press anim + WA order)    │
│ · Save vCard    │ │ · Photo Cards │ │ · Gallery Lightbox Sheet     │
│ · WhatsApp CTA  │ │ · Fallback    │ │ · NFC Tap Card & Copy Link   │
│ · TikTok Row    │ │   Category    │ │ · Edit Studio Info Drawer    │
│ · Threads Row   │ │   Cards       │ │                              │
└─────────────────┘ └───────────────┘ └──────────────────────────────┘
```

### Data Model & State

- **Studio Profile**: Name (`Fiezy 3D`), tagline, location label (editable), WhatsApp phone number, TikTok handle/URL, Threads handle/URL, custom order note, and shareable NFC URL.
- **Gallery Items**: Each item stores `id`, `title`, `category` (`clickers` | `flexi` | `figures` | `keychains`), `description`, `priceRange`, `imageSrc` (real uploaded assets for Clickers and Flexi Clickers), `highlightTags`, and `waPrompt`.
- **Custom Keycap Draft**: `text` (max 8 uppercase characters), `style` (`classic` | `flexi`), `frameColor` (Yellow, Bright Green, Black, Coral), and `keyColors[]` (cycling through your actual keycap color swatches).
- **UI State**: `activeSection` (mobile tab anchor), `activeCategory` (gallery filter), `selectedItem` (lightbox sheet), `isShareOpen` (NFC card modal), `isEditorOpen` (studio details drawer), and transient toast notification.

### Interactive Component & State Mapping

- **Social Link Rows & Primary CTAs**: Each link opens its real deep link safely in a new tab (`target="_blank" rel="noopener noreferrer"`), with WhatsApp URLs cleanly URI-encoded from the studio phone number.
- **Save Contact (`.vcf`) Button**: Builds a standards-compliant vCard string with business name, telephone, URL, and note, triggers an immediate browser download, and shows a confirmation toast.
- **Gallery Filter Tabs**: Updates `activeCategory` and instantly filters displayed product cards with smooth transitions and tabular item counts.
- **Product Card Click**: Opens the bottom sheet / modal displaying the full real photograph, specifications, and a one-tap **Inquire on WhatsApp** button referencing that specific item.
- **Custom Keycap Previewer**: Sanitizes input to letters/numbers, renders tactile 3D-styled square (Classic) or octagonal hinged (Flexi) tiles with individual press feedback and color cycling on tap, and compiles a clean WhatsApp custom order message.
- **NFC Card & Share Sheet**: Displays a crisp tap-card mockup, copies the live page URL (with `?ref=nfc` option) to clipboard using a safe fallback for restricted iframe contexts, and lets visitors save the contact card immediately.
- **Edit Studio Info Drawer**: Validates and saves updated brand name, bio, WhatsApp number, TikTok, and Threads links to `localStorage`, plus a one-click reset to defaults.
