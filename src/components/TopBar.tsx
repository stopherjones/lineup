import React from 'react';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  onGoDaily: () => void;
  onOpenArchive: () => void;
  onOpenRules: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onGoDaily,
  onOpenArchive,
  onOpenRules,
  muted,
  onToggleMute,
}) => {
  return (
    <header className="w-full border-b border-[#E2DFD7] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={onGoDaily}
          className="font-display text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Lineup Daily
        </button>

        {/* Utility Controls: Archive (always text-only), Rules & Sound */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenArchive}
            className="inline-flex items-center justify-center rounded-lg border border-[#D8D4CA] bg-white px-3 sm:px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Archive
          </button>

          <button
            type="button"
            onClick={onOpenRules}
            aria-label="How to play and scoring rules"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] min-w-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <BookOpen className="h-4 w-4 text-zinc-700" aria-hidden="true" />
            <span className="hidden sm:inline">Rules</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] min-w-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
