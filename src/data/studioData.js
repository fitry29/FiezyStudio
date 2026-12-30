export const STORAGE_KEY = 'fiezy_studio_profile_v1';

export const DEFAULT_PROFILE = {
  brandName: 'Fiezy Studio',
  tagline: 'Custom 3D-printed clickers, flexi chains & keychains',
  bio: 'Pick your letters, mix matte PLA colors, and feel the mechanical click. Built fresh for gifts, events, and everyday carry.',
  location: 'Malaysia',
  boothHours: 'Pop-up booths & custom orders',
  whatsappNumber: '601115053905',
  tiktokHandle: '@threedfiezy',
  tiktokUrl: 'https://www.tiktok.com/@threedfiezy',
  threadsHandle: '@afiz_bikers',
  threadsUrl: 'https://www.threads.net/@afiz_bikers',
  customNote: 'Custom names up to 8 letters ready fast. Ask about bulk booth or event souvenirs.',
};

export const PRICE_PER_LETTER = 4;

// Palette pulled directly from the real FIEZY and UITMM booth photos
export const KEYCAP_SWATCHES = [
  { id: 'sky', name: 'Sky Blue', hex: '#7AC4E6', edgeHex: '#509BBF', textHex: '#FFFFFF' },
  { id: 'mocha', name: 'Mocha', hex: '#9E6B3E', edgeHex: '#734B28', textHex: '#FFFFFF' },
  { id: 'cream', name: 'Cream', hex: '#F3DFC1', edgeHex: '#CEB694', textHex: '#191918' },
  { id: 'tangerine', name: 'Tangerine', hex: '#F27D24', edgeHex: '#C55B0E', textHex: '#FFFFFF' },
  { id: 'forest', name: 'Forest', hex: '#2A7A4B', edgeHex: '#1A5432', textHex: '#FFFFFF' },
  { id: 'blush', name: 'Blush Pink', hex: '#F5CBD2', edgeHex: '#D19BA5', textHex: '#FFFFFF' },
  { id: 'navy', name: 'Navy', hex: '#2F4378', edgeHex: '#1D2C54', textHex: '#FFFFFF' },
  { id: 'emerald', name: 'Emerald', hex: '#43B16E', edgeHex: '#2B854E', textHex: '#FFFFFF' },
];

export const FRAME_SWATCHES = [
  { id: 'lemon', name: 'Bright Yellow', hex: '#F7E733', edgeHex: '#C9B814' },
  { id: 'lime', name: 'Flexi Green', hex: '#4CE063', edgeHex: '#2AA63D' },
  { id: 'blue', name: 'Sky Blue', hex: '#5DA9E9', edgeHex: '#3B7FBC' },
  { id: 'cyan', name: 'Cyan', hex: '#46C7D1', edgeHex: '#2898A3' },
  { id: 'pink', name: 'Blush Pink', hex: '#F4A6B8', edgeHex: '#CC7A8E' },
  { id: 'cream', name: 'Cream', hex: '#F3DFC1', edgeHex: '#CEB694' },
  { id: 'charcoal', name: 'Charcoal', hex: '#292927', edgeHex: '#141413' },
  { id: 'tangerine', name: 'Tangerine', hex: '#EA6A1F', edgeHex: '#B84B0E' },
  { id: 'offwhite', name: 'Cloud White', hex: '#F1F0EA', edgeHex: '#CCCAC0' },
];

export const CATEGORY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'clickers', label: 'Clickers' },
  { id: 'flexi', label: 'Flexi' },
  { id: 'figures', label: 'Figures' },
  { id: 'keychains', label: 'Keychains' },
];

export const PRODUCTS = [
  {
    id: 'fiezy-name-clicker',
    title: 'Custom Name Bar Clicker',
    category: 'clickers',
    categoryLabel: 'Clickers',
    description: '5-key mechanical switch keychain with mix-and-match matte letter caps in a sturdy yellow housing.',
    priceLabel: 'RM 4 / letter',
    specText: '5 keys · Mechanical switch · Ball chain',
    imageSrc: '/assets/aistudio/image_5632b446.png',
    imageAlt: 'Yellow 5-key 3D printed custom name clicker keychain spelling FIEZY with colorful letter caps',
    imageObjectPosition: 'center 48%',
    featured: true,
    waPrompt: 'Hi! I would like to order a Custom Name Bar Clicker like the yellow FIEZY photo.',
    details: [
      'Real tactile keyboard switch under every letter cap',
      'Choose 1 to 8 letters or numbers from our booth tray',
      'Matte PLA finish with crisp raised lettering',
      'Includes matching ball-chain clasp for bags or keys',
    ],
  },
  {
    id: 'uitmm-flexi-clicker',
    title: 'Articulated Flexi Clicker',
    category: 'flexi',
    categoryLabel: 'Flexi Clickers',
    description: 'Linked octagonal clicker tiles printed in bright flexi green so every letter clicks and swings smoothly.',
    priceLabel: 'RM 4 / letter',
    specText: 'Linked hinges · Octagonal caps · Fidget ready',
    imageSrc: '/assets/aistudio/image_3fd077a9.png',
    imageAlt: 'Bright green articulated octagonal 3D printed flexi clicker keychain spelling UITMM',
    imageObjectPosition: 'center 46%',
    featured: true,
    waPrompt: 'Hi! I would like to order an Articulated Flexi Clicker like the green UITMM photo.',
    details: [
      'Print-in-place hinge links fold and drape naturally',
      'Octagonal bezels frame each swappable keycap',
      'Great sensory fidget for desks, backpacks, and gifts',
      'Custom letter sequences and dual-color frames available',
    ],
  },
  {
    id: 'mini-desk-figures',
    title: 'Mini Desk Figures',
    category: 'figures',
    categoryLabel: 'Figures',
    description: 'Small-batch stylized characters and cute companions printed in smooth matte filaments for desks and shelves.',
    priceLabel: 'Custom quote',
    specText: 'Matte PLA · Made to order · Gift ready',
    illustrationVariant: 'figure',
    waPrompt: 'Hi! I am interested in your 3D-printed Mini Desk Figures. Can you share available designs?',
    details: [
      'Custom color palettes matched to your setup or gift theme',
      'Compact pocket and monitor-stand sizes',
      'Available for single orders or event batches',
      'Message on WhatsApp for latest booth catalog photos',
    ],
  },
  {
    id: 'custom-nfc-keychain',
    title: 'Custom NFC Keychain',
    category: 'keychains',
    categoryLabel: 'Keychains',
    description: 'Tap-to-connect 3D-printed keychain for kids emergency contacts on school bags or custom business logo keychains.',
    priceLabel: 'Custom quote',
    specText: 'Kids emergency · Business logo · Ready to clip',
    imageSrc: '/assets/aistudio/image_a6b6d910.png',
    imageAlt: '3D printed backpack-shaped NFC keychain reading Tap For Emergency Contact in burgundy and white',
    imageObjectPosition: 'center 52%',
    featured: true,
    waPrompt: 'Hi! I would like to order a Custom NFC Keychain (kids emergency contact / business logo).',
    details: [
      'Kids emergency contact version clips easily onto school bags',
      'Custom shape and colors with your own business logo',
      'Tap with a phone to open emergency info or your business links',
      'Available for single orders or team and event batches',
    ],
  },
];

// Gentle mechanical key switch sound using Web Audio API (no external files required)
let audioCtx = null;

export function playKeyClickSound(style = 'classic') {
  if (typeof window === 'undefined') return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = style === 'classic' ? 'triangle' : 'square';
    const startFreq = style === 'classic' ? 920 : 680;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.032);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(style === 'classic' ? 1800 : 1200, now);
    filter.Q.setValueAtTime(1.4, now);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.048);
  } catch {
    // Audio playback can be blocked silently if browser restricts it
  }
}
