import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav.jsx';
import { ContactHub } from './components/ContactHub.jsx';
import { CustomKeycapBuilder } from './components/CustomKeycapBuilder.jsx';
import { EditStudioDrawer } from './components/EditStudioDrawer.jsx';
import { NfcCardModal } from './components/NfcCardModal.jsx';
import { NfcCardSection } from './components/NfcCardSection.jsx';
import { ProductGallery } from './components/ProductGallery.jsx';
import { ProductModal } from './components/ProductModal.jsx';
import { TopBar } from './components/TopBar.jsx';
import { DEFAULT_PROFILE, PRODUCTS, STORAGE_KEY } from './data/studioData.js';
import { copyTextSafely, getShareUrl } from './utils/contact.js';

function loadStoredProfile() {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState(loadStoredProfile);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Track active mobile tab while scrolling
  useEffect(() => {
    const sectionIds = ['home', 'custom', 'gallery', 'nfc'];
    const handleScroll = () => {
      const offset = window.scrollY + 180;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveTab(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSaveProfile = (next) => {
    setProfile(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues gracefully
    }
    showToast('Studio info saved');
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Reset to default studio info');
  };

  const handleCopyLink = async () => {
    const ok = await copyTextSafely(getShareUrl());
    if (ok) {
      setCopied(true);
      showToast('Link copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      showToast('Copy failed — copy the address bar link manually');
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.brandName,
          text: `${profile.brandName} — ${profile.tagline}`,
          url,
        });
        return;
      } catch {
        // User canceled share sheet or unsupported in iframe — fall through to copy
      }
    }
    await handleCopyLink();
  };

  const handleJumpTo = (tab) => {
    setActiveTab(tab);
    const el = document.getElementById(tab);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInspectNfcKeychain = () => {
    const nfcItem = PRODUCTS.find((item) => item.id === 'custom-nfc-keychain');
    if (nfcItem) {
      setSelectedProduct(nfcItem);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <TopBar brandName={profile.brandName} onShareClick={() => setIsShareModalOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-5 sm:px-6 sm:pt-7 lg:pb-14">
        {/* Responsive 2-column desktop studio grid / 1-column mobile Linktree stack */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[380px_1fr] lg:items-start lg:gap-7">
          <div className="lg:sticky lg:top-20">
            <ContactHub
              profile={profile}
              onJumpToNfc={() => handleJumpTo('nfc')}
              onJumpToCustom={() => handleJumpTo('custom')}
              onOpenEditor={() => setIsEditorOpen(true)}
            />
          </div>

          <div className="space-y-5 lg:space-y-6">
            <CustomKeycapBuilder profile={profile} />
            <ProductGallery onSelectProduct={setSelectedProduct} />
            <NfcCardSection
              profile={profile}
              onInspectProduct={handleInspectNfcKeychain}
            />

            <footer className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs text-ink-muted">
              <span>© {new Date().getFullYear()} {profile.brandName}</span>
              <span>{profile.location} · Custom 3D Printing</span>
            </footer>
          </div>
        </div>
      </main>

      <BottomNav activeTab={activeTab} onSelect={handleJumpTo} />

      <ProductModal
        item={selectedProduct}
        profile={profile}
        onClose={() => setSelectedProduct(null)}
      />

      <NfcCardModal
        open={isShareModalOpen}
        profile={profile}
        copied={copied}
        onClose={() => setIsShareModalOpen(false)}
        onCopyLink={handleCopyLink}
        onNativeShare={handleNativeShare}
      />

      <EditStudioDrawer
        open={isEditorOpen}
        profile={profile}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />

      {/* Non-intrusive toast confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white shadow-lg whitespace-nowrap lg:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
