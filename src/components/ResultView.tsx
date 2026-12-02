import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Minus,
  RefreshCw,
  Share2,
  X,
} from 'lucide-react';
import {
  CharacterCard,
  DailyLineup,
  EvaluationResult,
  PeepConfig,
} from '../types/peep';
import { buildShareText } from '../utils/scoring';
import { PeepPortrait } from './PeepPortrait';

interface ResultViewProps {
  lineup: DailyLineup;
  guess: PeepConfig;
  result: EvaluationResult;
  observationSeconds: number;
  onPlayPractice: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  lineup,
  guess,
  result,
  observationSeconds,
  onPlayPractice,
}) => {
  const [copied, setCopied] = useState(false);
  const targetChar: CharacterCard =
    lineup.characters[lineup.prompt.targetIndex];

  const handleCopyShare = async () => {
    const text = buildShareText(
      lineup.editionNumber,
      lineup.isDaily,
      result
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Comparison and score results"
      className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
    >
      {/* Top Result Summary & Side-by-Side Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-6 border-b border-[#EAE7DF] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <span>
                {lineup.isDaily
                  ? `Edition #${lineup.editionNumber}`
                  : 'Practice Run'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {lineup.isDaily
                  ? `${lineup.difficulty.dayName} (${lineup.difficulty.tierLabel})`
                  : lineup.difficulty.tierLabel}
              </span>
              {lineup.isDaily && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{lineup.dateLabel}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                Studied in {observationSeconds}s
              </span>
            </div>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              <span className="font-mono-tabular">
                {result.totalScore} / {result.maxScore}
              </span>{' '}
              pts — {result.gradeLabel}
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Prompt: &ldquo;{lineup.prompt.headline}&rdquo; · Target:{' '}
              <span className="font-semibold text-zinc-900">
                {targetChar.name}
              </span>{' '}
              <span className="font-mono-tabular text-zinc-500">
                ({result.percentage}% accuracy)
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8D4CA] bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copied ? (
                <>
                  <Copy className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Copied Grid!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <span>Copy Share Grid</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onPlayPractice}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Play Practice Round</span>
            </button>
          </div>
        </div>

        {/* Side-by-Side Portraits */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col items-center">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <span>Original: {targetChar.name}</span>
              {targetChar.speechBubble && (
                <span className="text-xs font-normal text-zinc-500">
                  · &ldquo;{targetChar.speechBubble}&rdquo;
                </span>
              )}
            </div>
            <div className="w-full max-w-[270px] overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#F3F1EC] p-2">
              <PeepPortrait
                peep={targetChar.peep}
                backdropHex={targetChar.backdropHex}
                className="aspect-[320/340] w-full"
              />
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <span>Your Recreation</span>
              <span className="font-mono-tabular text-xs font-normal text-zinc-500">
                · {result.totalScore} / {result.maxScore} pts
              </span>
            </div>
            <div className="w-full max-w-[270px] overflow-hidden rounded-2xl border-2 border-blue-600 bg-[#F3F1EC] p-2">
              <PeepPortrait
                peep={guess}
                backdropHex="#EEF3FA"
                className="aspect-[320/340] w-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Trait-by-Trait Accuracy Breakdown */}
      <div className="rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display text-xl font-bold text-zinc-950">
            Trait-by-Trait Breakdown
          </h2>
          <p className="text-xs text-zinc-500 font-mono-tabular">
            {result.exactCount} / {result.activeTraitCount} active traits exact
            {result.closeCount > 0 ? ` · ${result.closeCount} close` : ''}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E2D9] text-xs font-semibold text-zinc-500">
                <th className="py-3 pr-4">Trait</th>
                <th className="py-3 px-4">Original</th>
                <th className="py-3 px-4">Your Pick</th>
                <th className="py-3 px-4">Match</th>
                <th className="py-3 pl-4 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE5]">
              {result.traitScores.map((trait) => (
                <tr key={trait.traitKey} className="align-middle">
                  <td className="py-3.5 pr-4 font-semibold text-zinc-900 whitespace-nowrap">
                    {trait.traitLabel}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-800">
                    {trait.expectedLabel}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600">
                    {trait.guessLabel}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {trait.status === 'exact' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Exact Match</span>
                      </span>
                    )}
                    {trait.status === 'close' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                        <Minus className="h-4 w-4" aria-hidden="true" />
                        <span>Close{trait.note ? ` (${trait.note})` : ''}</span>
                      </span>
                    )}
                    {trait.status === 'omitted' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                        <Minus className="h-4 w-4" aria-hidden="true" />
                        <span>Not present (no bonus)</span>
                      </span>
                    )}
                    {trait.status === 'miss' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700">
                        <X className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {trait.note ? trait.note : 'Missed'}
                        </span>
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 pl-4 text-right font-mono-tabular font-semibold text-zinc-900 whitespace-nowrap">
                    {trait.maxPoints === 0
                      ? trait.pointsEarned < 0
                        ? `${trait.pointsEarned} pts`
                        : '0 / 0'
                      : `${trait.pointsEarned} / ${trait.maxPoints}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Lineup Review */}
      <div className="rounded-2xl border border-[#DDD9CE] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-xl font-bold text-zinc-950">
          Full {lineup.characters.length}-Character Lineup
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Everyone who appeared in this round&apos;s carousel.
        </p>

        <div
          className={`mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            lineup.characters.length === 3
              ? 'lg:grid-cols-3'
              : lineup.characters.length === 4
                ? 'lg:grid-cols-4'
                : lineup.characters.length === 5
                  ? 'lg:grid-cols-5'
                  : 'lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {lineup.characters.map((char, idx) => {
            const isTarget = idx === lineup.prompt.targetIndex;
            return (
              <div
                key={char.id}
                className={`flex flex-col rounded-xl border p-3 ${
                  isTarget
                    ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-600'
                    : 'border-[#E2DFD7] bg-[#FAF9F5]'
                }`}
              >
                <div className="overflow-hidden rounded-lg border border-zinc-900/20 bg-white">
                  <PeepPortrait
                    peep={char.peep}
                    backdropHex={char.backdropHex}
                    className="aspect-[320/340] w-full"
                  />
                </div>
                <div className="mt-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-base font-bold text-zinc-950">
                      {char.name}
                    </span>
                    {isTarget && (
                      <span className="text-[11px] font-semibold text-blue-700">
                        Target
                      </span>
                    )}
                  </div>
                  {char.speechBubble && (
                    <p className="mt-1 text-xs leading-snug text-zinc-600">
                      &ldquo;{char.speechBubble}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
