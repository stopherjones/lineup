import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  activeSection: 'daily' | 'practice' | 'catalogue' | 'rules';
  onGoDaily: () => void;
  onStartPractice: () => void;
  onOpenCatalogue: () => void;
  onOpenRules: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onGoDaily,
  onStartPractice,
  onOpenCatalogue,
  onOpenRules,
  muted,
  onToggleMute,
}) => {
  return (
    <header className="w-full border-b border-[#E2DFD7] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onGoDaily}
          className="font-display text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Lineup Daily
        </button>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
        >
          <button
            type="button"
            onClick={onGoDaily}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'daily'
                ? 'text-zinc-950 underline underline-offset-4 decoration-2 decoration-blue-600'
                : ''
            }`}
          >
            Today&apos;s Case
          </button>
          <button
            type="button"
            onClick={onStartPractice}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'practice'
                ? 'text-zinc-950 underline underline-offset-4 decoration-2 decoration-blue-600'
                : ''
            }`}
          >
            Practice Run
          </button>
          <button
            type="button"
            onClick={onOpenCatalogue}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'catalogue'
                ? 'text-zinc-950 underline underline-offset-4 decoration-2 decoration-blue-600'
                : ''
            }`}
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
              activeSection === 'rules'
                ? 'text-zinc-950 underline underline-offset-4 decoration-2 decoration-blue-600'
                : ''
            }`}
          >
            How to Play
          </button>
        </nav>

        {/* Zone 3: Single primary utility action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span>Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                <span>Sound On</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile secondary compact nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-center gap-5 border-t border-[#EAE7DF] px-4 py-2 text-xs font-medium text-zinc-600 overflow-x-auto"
      >
        <button
          type="button"
          onClick={onGoDaily}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeSection === 'daily' ? 'text-zinc-950 font-semibold' : ''
          }`}
        >
          Today&apos;s Case
        </button>
        <button
          type="button"
          onClick={onStartPractice}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeSection === 'practice' ? 'text-zinc-950 font-semibold' : ''
          }`}
        >
          Practice Run
        </button>
        <button
          type="button"
          onClick={onOpenCatalogue}
          className="whitespace-nowrap shrink-0 py-1"
        >
          Catalogue
        </button>
        <button
          type="button"
          onClick={onOpenRules}
          className="whitespace-nowrap shrink-0 py-1"
        >
          How to Play
        </button>
      </nav>
    </header>
  );
};
