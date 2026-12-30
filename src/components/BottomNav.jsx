import { Grid2X2, Home, Nfc, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Contact', icon: Home },
  { id: 'custom', label: 'Custom', icon: Sparkles },
  { id: 'gallery', label: 'Gallery', icon: Grid2X2 },
  { id: 'nfc', label: 'NFC', icon: Nfc },
];

export function BottomNav({ activeTab, onSelect }) {
  return (
    <nav
      aria-label="Mobile section navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline bg-surface/92 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-14 max-w-md grid-cols-4 items-center px-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Icon className="h-4.75 w-4.75" strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
