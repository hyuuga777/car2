import { useState } from 'react';
import { Check, ChevronUp, Layers } from 'lucide-react';
import { SCREEN_OPTIONS, type ScreenId } from '../data/krocokar';

interface ScreenSwitcherProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
}

export function ScreenSwitcher({ activeScreen, onSelectScreen }: ScreenSwitcherProps) {
  const [open, setOpen] = useState(false);
  const current = SCREEN_OPTIONS.find((s) => s.id === activeScreen) ?? SCREEN_OPTIONS[0];

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div
          role="menu"
          aria-label="Alternar tela do design"
          className="w-64 bg-surface-card border border-outline rounded-md p-2 shadow-2xl"
        >
          <div className="px-3 py-1.5 border-b border-outline mb-1">
            <span className="font-label text-label-sm uppercase text-primary">Layouts Krocokar</span>
          </div>
          {SCREEN_OPTIONS.map((option) => {
            const isSelected = option.id === activeScreen;
            return (
              <button
                key={option.id}
                role="menuitem"
                type="button"
                onClick={() => {
                  onSelectScreen(option.id);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-surface-elevated text-on-surface'
                    : 'text-on-surface-muted hover:bg-surface hover:text-on-surface'
                }`}
              >
                <div className="min-w-0">
                  <span className="font-label text-label-md block truncate">{option.label}</span>
                  <span className="font-body text-xs text-on-surface-muted block truncate">{option.description}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 min-h-10 px-3.5 py-2 rounded bg-surface-card/95 backdrop-blur-sm border border-outline hover:border-primary text-on-surface transition-colors shadow-xl cursor-pointer whitespace-nowrap shrink-0"
      >
        <Layers className="w-4 h-4 text-primary" aria-hidden="true" />
        <span className="font-label text-label-md">{current.label}</span>
        <ChevronUp
          className={`w-4 h-4 text-on-surface-muted transition-transform duration-state-change ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
