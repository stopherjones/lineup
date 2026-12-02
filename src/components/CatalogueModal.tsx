import React, { useState } from 'react';
import { Shuffle, X } from 'lucide-react';
import {
  CLOTHING_COLORS,
  CLOTHING_STYLES,
  DEFAULT_PEEP,
  EXTRA_DETAILS,
  FACIAL_HAIR_STYLES,
  GLASSES_STYLES,
  HAIR_COLORS,
  HAIR_STYLES,
  SKIN_TONES,
} from '../data/peepCatalog';
import { PeepConfig } from '../types/peep';
import { PeepPortrait } from './PeepPortrait';

interface CatalogueModalProps {
  open: boolean;
  onClose: () => void;
}

export const CatalogueModal: React.FC<CatalogueModalProps> = ({
  open,
  onClose,
}) => {
  const [sample, setSample] = useState<PeepConfig>(DEFAULT_PEEP);

  if (!open) return null;

  const randomizeSample = () => {
    const pick = <T extends { id: string }>(arr: T[]) =>
      arr[Math.floor(Math.random() * arr.length)].id;
    setSample({
      skinTone: pick(SKIN_TONES) as PeepConfig['skinTone'],
      hairStyle: pick(HAIR_STYLES) as PeepConfig['hairStyle'],
      hairColor: pick(HAIR_COLORS) as PeepConfig['hairColor'],
      face: 'calm',
      glasses: pick(GLASSES_STYLES) as PeepConfig['glasses'],
      facialHair: pick(FACIAL_HAIR_STYLES) as PeepConfig['facialHair'],
      clothingStyle: pick(CLOTHING_STYLES) as PeepConfig['clothingStyle'],
      clothingColor: pick(CLOTHING_COLORS) as PeepConfig['clothingColor'],
      extra: pick(EXTRA_DETAILS) as PeepConfig['extra'],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalogue-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE7DF] pb-4">
          <div>
            <h2
              id="catalogue-modal-title"
              className="font-display text-2xl font-bold text-zinc-950"
            >
              Character Catalogue Sandbox
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Every daily cast is drawn from modular illustrated character
              combinations. Test any trait below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalogue"
            className="rounded-lg border border-[#E2DFD7] p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 min-h-[40px] min-w-[40px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#F3F1EC] p-2">
              <PeepPortrait
                peep={sample}
                backdropHex="#EAE6DC"
                className="aspect-[320/340] w-full"
              />
            </div>
            <button
              type="button"
              onClick={randomizeSample}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Generate Random Character</span>
            </button>
          </div>

          <div className="md:col-span-7 space-y-5 text-sm">
            <div>
              <h3 className="font-semibold text-zinc-900">
                Clothing Styles ({CLOTHING_STYLES.length} styles ×{' '}
                {CLOTHING_COLORS.length} colors)
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CLOTHING_STYLES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setSample((s) => ({ ...s, clothingStyle: c.id }))
                    }
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      sample.clothingStyle === c.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-[#E2DFD7] text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-zinc-900">
                Hair &amp; Headgear ({HAIR_STYLES.length} styles ×{' '}
                {HAIR_COLORS.length} colors)
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {HAIR_STYLES.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() =>
                      setSample((s) => ({ ...s, hairStyle: h.id }))
                    }
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      sample.hairStyle === h.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-[#E2DFD7] text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-zinc-900">
                Eyewear ({GLASSES_STYLES.length} options) &amp; Extras (
                {EXTRA_DETAILS.length} options)
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {GLASSES_STYLES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSample((s) => ({ ...s, glasses: g.id }))}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      sample.glasses === g.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-[#E2DFD7] text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
                {EXTRA_DETAILS.filter((e) => e.id !== 'none').map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSample((s) => ({ ...s, extra: ex.id }))}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      sample.extra === ex.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-[#E2DFD7] text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-zinc-900">
                Facial Hair ({FACIAL_HAIR_STYLES.length} options)
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {FACIAL_HAIR_STYLES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() =>
                      setSample((s) => ({ ...s, facialHair: f.id }))
                    }
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      sample.facialHair === f.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-[#E2DFD7] text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
