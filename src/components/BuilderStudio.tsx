import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Check, RotateCcw, Shuffle } from 'lucide-react';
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
  getLabel,
} from '../data/peepCatalog';
import {
  BuilderCategory,
  DailyPrompt,
  PeepConfig,
} from '../types/peep';
import { PeepPortrait } from './PeepPortrait';
import {
  ClothingTraitIcon,
  ExtraTraitIcon,
  FacialHairTraitIcon,
  GlassesTraitIcon,
  HairTraitIcon,
} from './TraitIcon';
import { soundFx } from '../utils/sound';

interface BuilderStudioProps {
  prompt: DailyPrompt;
  dateLabel: string;
  editionNumber: number;
  isDaily: boolean;
  onSubmit: (guess: PeepConfig) => void;
}

const CATEGORIES: { id: BuilderCategory; label: string }[] = [
  { id: 'skin', label: 'Skin' },
  { id: 'hair', label: 'Hair & Hat' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'facialHair', label: 'Facial Hair' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'extra', label: 'Extras' },
];

export const BuilderStudio: React.FC<BuilderStudioProps> = ({
  prompt,
  dateLabel,
  editionNumber,
  isDaily,
  onSubmit,
}) => {
  const [guess, setGuess] = useState<PeepConfig>(DEFAULT_PEEP);
  const [activeTab, setActiveTab] = useState<BuilderCategory>('skin');
  const [showFloatingInset, setShowFloatingInset] = useState(false);

  const previewRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show the compact top-right Picture-in-Picture inset whenever the primary portrait scrolls out of view
        setShowFloatingInset(!entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updateTrait = <K extends keyof PeepConfig>(
    key: K,
    value: PeepConfig[K]
  ) => {
    soundFx.playTick();
    setGuess((prev) => ({ ...prev, [key]: value }));
  };

  const handleRandomize = () => {
    soundFx.playCardFlip();
    const pickRandom = <T extends { id: string }>(arr: T[]) =>
      arr[Math.floor(Math.random() * arr.length)].id;
    setGuess({
      skinTone: pickRandom(SKIN_TONES) as PeepConfig['skinTone'],
      hairStyle: pickRandom(HAIR_STYLES) as PeepConfig['hairStyle'],
      hairColor: pickRandom(HAIR_COLORS) as PeepConfig['hairColor'],
      face: 'calm',
      glasses: pickRandom(GLASSES_STYLES) as PeepConfig['glasses'],
      facialHair: pickRandom(FACIAL_HAIR_STYLES) as PeepConfig['facialHair'],
      clothingStyle: pickRandom(CLOTHING_STYLES) as PeepConfig['clothingStyle'],
      clothingColor: pickRandom(CLOTHING_COLORS) as PeepConfig['clothingColor'],
      extra: pickRandom(EXTRA_DETAILS) as PeepConfig['extra'],
    });
  };

  const handleReset = () => {
    soundFx.playTick();
    setGuess(DEFAULT_PEEP);
  };

  const scrollToMainPreview = () => {
    previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      aria-label="Character recreation studio"
      className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
    >
      {/* Floating Picture-in-Picture Top-Right Inset when main portrait scrolls offscreen */}
      <AnimatePresence>
        {showFloatingInset && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-4 right-4 z-40 w-28 sm:w-32 rounded-2xl border-2 border-zinc-900 bg-white p-1.5 shadow-lg"
            aria-label="Pinned recreation preview"
          >
            <div className="overflow-hidden rounded-xl bg-[#F3F1EC]">
              <PeepPortrait
                peep={guess}
                backdropHex="#F1EFE8"
                className="aspect-[320/340] w-full"
              />
            </div>
            <button
              type="button"
              onClick={scrollToMainPreview}
              className="mt-1 flex w-full items-center justify-center gap-1 rounded-lg bg-zinc-900 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
              <span>Your Build</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Test Prompt Header (Spoiler-free) */}
      <div className="mb-6 rounded-2xl border border-[#DDD9CE] bg-white px-6 py-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span>Memory Test</span>
          <span aria-hidden="true">·</span>
          <span>{isDaily ? `Edition #${editionNumber}` : 'Practice Run'}</span>
          {isDaily && (
            <>
              <span aria-hidden="true">·</span>
              <span>{dateLabel}</span>
            </>
          )}
        </div>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl text-balance">
          {prompt.headline}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">{prompt.subtext}</p>
      </div>

      {/* Main Split Studio */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Sticky Live Portrait Canvas + Submit */}
        <div
          ref={previewRef}
          className="lg:col-span-5 lg:sticky lg:top-6 rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-zinc-900">
              Your Recreation
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRandomize}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD7] px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shuffle</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD7] px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[290px] overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#F3F1EC] p-2">
            <PeepPortrait
              peep={guess}
              backdropHex="#F1EFE8"
              className="aspect-[320/340] w-full"
            />
          </div>

          {/* Unboxed summary line of selected traits */}
          <p className="mt-4 text-center text-xs leading-relaxed text-zinc-600">
            {getLabel(SKIN_TONES, guess.skinTone)} ·{' '}
            {getLabel(HAIR_COLORS, guess.hairColor)}{' '}
            {getLabel(HAIR_STYLES, guess.hairStyle)} ·{' '}
            {getLabel(GLASSES_STYLES, guess.glasses)} ·{' '}
            {getLabel(CLOTHING_COLORS, guess.clothingColor)}{' '}
            {getLabel(CLOTHING_STYLES, guess.clothingStyle)}
          </p>

          <button
            type="button"
            onClick={() => onSubmit(guess)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Lock In &amp; Score Character</span>
          </button>
        </div>

        {/* Right: Category Tabs + Trait Controls with Graphic Icons */}
        <div className="lg:col-span-7 rounded-2xl border border-[#DDD9CE] bg-white p-5 shadow-sm sm:p-6">
          <div
            role="tablist"
            aria-label="Character trait categories"
            className="flex flex-wrap gap-1.5 rounded-xl bg-[#F3F1EC] p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex-1 min-w-[84px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            {activeTab === 'skin' && (
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Select Skin Tone
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Adjacent shades receive partial credit.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {SKIN_TONES.map((tone) => {
                    const selected = guess.skinTone === tone.id;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => updateTrait('skinTone', tone.id)}
                        className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          selected
                            ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600'
                            : 'border-[#E2DFD7] bg-white hover:border-zinc-400'
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-full border border-zinc-900/30"
                          style={{ backgroundColor: tone.hex }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-zinc-900 truncate">
                          {tone.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'hair' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Hairstyle or Headgear
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {HAIR_STYLES.map((style) => {
                      const selected = guess.hairStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => updateTrait('hairStyle', style.id)}
                          className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            selected
                              ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                              : 'border-[#E2DFD7] bg-white text-zinc-800 hover:border-zinc-400'
                          }`}
                        >
                          <HairTraitIcon
                            styleId={style.id}
                            colorId={guess.hairColor}
                          />
                          <span className="truncate">{style.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    {guess.hairStyle === 'beanie' ? 'Hat Color' : 'Hair Color'}
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {HAIR_COLORS.map((color) => {
                      const selected = guess.hairColor === color.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => updateTrait('hairColor', color.id)}
                          className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            selected
                              ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                              : 'border-[#E2DFD7] bg-white hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-zinc-900/25"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium text-zinc-900 truncate">
                            {color.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'glasses' && (
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Eyewear &amp; Glasses
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {GLASSES_STYLES.map((item) => {
                    const selected = guess.glasses === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateTrait('glasses', item.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          selected
                            ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                            : 'border-[#E2DFD7] bg-white text-zinc-800 hover:border-zinc-400'
                        }`}
                      >
                        <GlassesTraitIcon styleId={item.id} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'facialHair' && (
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Facial Hair
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {FACIAL_HAIR_STYLES.map((item) => {
                    const selected = guess.facialHair === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateTrait('facialHair', item.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          selected
                            ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                            : 'border-[#E2DFD7] bg-white text-zinc-800 hover:border-zinc-400'
                        }`}
                      >
                        <FacialHairTraitIcon
                          styleId={item.id}
                          colorId={guess.hairColor}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'clothing' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Outfit Style
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {CLOTHING_STYLES.map((item) => {
                      const selected = guess.clothingStyle === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => updateTrait('clothingStyle', item.id)}
                          className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            selected
                              ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                              : 'border-[#E2DFD7] bg-white text-zinc-800 hover:border-zinc-400'
                          }`}
                        >
                          <ClothingTraitIcon
                            styleId={item.id}
                            colorId={guess.clothingColor}
                          />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Outfit Color
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {CLOTHING_COLORS.map((color) => {
                      const selected = guess.clothingColor === color.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => updateTrait('clothingColor', color.id)}
                          className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            selected
                              ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                              : 'border-[#E2DFD7] bg-white hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-zinc-900/25"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium text-zinc-900 truncate">
                            {color.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'extra' && (
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Accessories &amp; Extra Details
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {EXTRA_DETAILS.map((item) => {
                    const selected = guess.extra === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateTrait('extra', item.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          selected
                            ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                            : 'border-[#E2DFD7] bg-white text-zinc-800 hover:border-zinc-400'
                        }`}
                      >
                        <ExtraTraitIcon styleId={item.id} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
