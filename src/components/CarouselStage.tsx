import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { CharacterCard, DifficultyConfig } from '../types/peep';
import { PeepPortrait } from './PeepPortrait';
import { soundFx } from '../utils/sound';

interface CarouselStageProps {
  characters: CharacterCard[];
  dateLabel: string;
  editionNumber: number;
  isDaily: boolean;
  difficulty: DifficultyConfig;
  onComplete: (elapsedSeconds: number) => void;
}

const SECONDS_PER_CARD = 10;

export const CarouselStage: React.FC<CarouselStageProps> = ({
  characters,
  dateLabel,
  editionNumber,
  isDaily,
  difficulty,
  onComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SECONDS_PER_CARD);
  const [startedAt] = useState(() => Date.now());

  const currentChar = characters[currentIndex];
  const isLast = currentIndex === characters.length - 1;

  const advance = () => {
    soundFx.playCardFlip();
    if (isLast) {
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      onComplete(elapsed);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSecondsLeft(SECONDS_PER_CARD);
    }
  };

  useEffect(() => {
    setSecondsLeft(SECONDS_PER_CARD);
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [currentIndex]);

  useEffect(() => {
    if (secondsLeft === 0) {
      const t = window.setTimeout(() => {
        advance();
      }, 150);
      return () => window.clearTimeout(t);
    }
  }, [secondsLeft]);

  return (
    <section
      aria-label="Character observation carousel"
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10"
    >
      {/* Top Progress Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span>{isDaily ? `Edition #${editionNumber}` : 'Practice Run'}</span>
          <span aria-hidden="true">·</span>
          <span>
            {isDaily
              ? `${difficulty.dayName} (${difficulty.tierLabel})`
              : difficulty.tierLabel}
          </span>
          {isDaily && (
            <>
              <span aria-hidden="true">·</span>
              <span>{dateLabel}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-zinc-900 font-semibold">
            Person {currentIndex + 1} of {characters.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 font-mono-tabular">
            <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            {secondsLeft}s remaining
          </span>
        </div>
      </div>

      {/* Dynamic Step Segments */}
      <div
        className="mb-8 grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${characters.length}, minmax(0, 1fr))`,
        }}
        aria-hidden="true"
      >
        {characters.map((char, idx) => (
          <div
            key={char.id}
            className="h-1.5 overflow-hidden rounded-full bg-[#E4E1D8]"
          >
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                idx < currentIndex
                  ? 'w-full bg-zinc-900'
                  : idx === currentIndex
                    ? 'bg-blue-600'
                    : 'w-0'
              }`}
              style={
                idx === currentIndex
                  ? {
                      width: `${
                        ((SECONDS_PER_CARD - secondsLeft) / SECONDS_PER_CARD) *
                        100
                      }%`,
                    }
                  : undefined
              }
            />
          </div>
        ))}
      </div>

      {/* Main Character Observation Card */}
      <div className="rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-sm sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChar.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-center gap-8 md:grid-cols-12"
          >
            {/* Portrait Frame */}
            <div className="md:col-span-6 flex justify-center">
              <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#F3F1EC] p-2">
                <PeepPortrait
                  peep={currentChar.peep}
                  backdropHex={currentChar.backdropHex}
                  className="aspect-[320/340] w-full"
                />
              </div>
            </div>

            {/* Name & Speech Bubble */}
            <div className="md:col-span-6 flex flex-col items-start justify-center space-y-6">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Subject #{currentIndex + 1}
                </p>
                <h2 className="font-display mt-1 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                  {currentChar.name}
                </h2>
              </div>

              {currentChar.speechBubble ? (
                <div className="relative w-full rounded-2xl border-2 border-zinc-900 bg-[#FAF9F5] px-5 py-4">
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute -left-2.5 top-6 h-4 w-4 rotate-45 border-b-2 border-l-2 border-zinc-900 bg-[#FAF9F5]"
                  />
                  <p className="text-base font-medium leading-relaxed text-zinc-900 sm:text-lg">
                    &ldquo;{currentChar.speechBubble}&rdquo;
                  </p>
                </div>
              ) : (
                <p className="text-sm text-zinc-500 italic">
                  {currentChar.name} didn&apos;t say anything—take a close look at their outfit, hair, eyewear, and details.
                </p>
              )}

              <div className="pt-2 w-full">
                <button
                  type="button"
                  onClick={advance}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span>
                    {isLast ? 'Start Memory Test' : 'Next Person'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="mt-3 text-xs text-zinc-500">
                  Study carefully—you won&apos;t be able to view previous cards once you advance.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
