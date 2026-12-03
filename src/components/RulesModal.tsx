import React from 'react';
import { X } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE7DF] pb-4">
          <h2
            id="rules-modal-title"
            className="font-display text-2xl font-bold text-zinc-950"
          >
            How to Play Lineup Daily
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rules"
            className="rounded-lg border border-[#E2DFD7] p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 min-h-[40px] min-w-[40px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-700">
          <li>
            <span className="font-semibold text-zinc-950">
              01. Weekly difficulty curve (Monday to Sunday).
            </span>{' '}
            Monday starts with 3 characters using skin, hair, and clothing
            only, building across the week up to Sunday&apos;s 6-character
            expert lineup with +2 extra elements from glasses, facial hair, or
            extras.
          </li>
          <li>
            <span className="font-semibold text-zinc-950">
              02. Observe on the 10-second timer.
            </span>{' '}
            Each character stays visible for 10 seconds (or advance early when
            ready). Notice their name, outfit, hair, accessories, and
            conversations—once you move forward, you cannot go back.
          </li>
          <li>
            <span className="font-semibold text-zinc-950">
              03. Recreate from memory &amp; score by complexity.
            </span>{' '}
            Rebuild the target character and compare trait-by-trait. Core traits
            award up to 64 base points, and harder characters with eyewear,
            facial hair, or extras offer higher point totals—while leaving an
            absent trait empty earns 0/0 rather than bonus points.
          </li>
        </ol>

        <div className="mt-6 rounded-xl border border-[#EAE7DF] bg-[#FAF9F5] p-4 text-xs leading-relaxed text-zinc-600">
          <p className="font-semibold text-zinc-900">Privacy statement</p>
          <p className="mt-1">
            Lineup is a non-commercial, daily, browser-based observation and
            memory game. No personal data is asked for or collected. There are
            no ads, and no cookies, tracking or analytical tools. Streaks and
            scores are saved only in your browser&apos;s local storage.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 min-h-[44px]"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
