import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ArchiveEditionSummary, DailyProgress } from '../types/peep';

interface ArchiveModalProps {
  open: boolean;
  onClose: () => void;
  editions: ArchiveEditionSummary[];
  history: Record<string, DailyProgress>;
  onSelectEdition: (dateKey: string) => void;
}

type ArchiveFilter = 'all' | 'unplayed' | 'completed';

const PAGE_SIZE = 7;

export const ArchiveModal: React.FC<ArchiveModalProps> = ({
  open,
  onClose,
  editions,
  history,
  onSelectEdition,
}) => {
  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    if (open) {
      setVisibleCount(PAGE_SIZE);
    }
  }, [open]);

  const handleFilterChange = (nextFilter: ArchiveFilter) => {
    setFilter(nextFilter);
    setVisibleCount(PAGE_SIZE);
  };

  const completedCount = useMemo(
    () => editions.filter((ed) => history[ed.dateKey]?.completed).length,
    [editions, history]
  );

  const filteredEditions = useMemo(() => {
    if (filter === 'unplayed') {
      return editions.filter((ed) => !history[ed.dateKey]?.completed);
    }
    if (filter === 'completed') {
      return editions.filter((ed) => Boolean(history[ed.dateKey]?.completed));
    }
    return editions;
  }, [editions, history, filter]);

  const visibleEditions = useMemo(
    () => filteredEditions.slice(0, visibleCount),
    [filteredEditions, visibleCount]
  );

  const hasMore = filteredEditions.length > visibleCount;

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
    >
      <div className="flex w-full max-w-2xl max-h-[90vh] flex-col rounded-2xl border border-[#DDD9CE] bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE7DF] p-6 pb-4 sm:px-8 sm:pt-7">
          <div>
            <h2
              id="archive-modal-title"
              className="font-display text-2xl font-bold text-zinc-950"
            >
              Daily Archive
            </h2>
            <p className="mt-1 text-xs text-zinc-600">
              <span className="font-mono-tabular font-semibold text-zinc-900">
                {completedCount} of {editions.length}
              </span>{' '}
              {editions.length === 1 ? 'lineup' : 'lineups'} completed · Past
              lineups do not change your daily streak
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close archive"
            className="rounded-lg border border-[#E2DFD7] p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 min-h-[40px] min-w-[40px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Bar + Browser Storage Notice */}
        <div className="border-b border-[#EAE7DF] px-6 py-4 sm:px-8 space-y-3">
          <div
            role="group"
            aria-label="Filter archive lineups"
            className="inline-flex flex-wrap rounded-xl bg-[#F3F1EC] p-1 gap-1"
          >
            {(
              [
                { id: 'all', label: `All (${editions.length})` },
                {
                  id: 'unplayed',
                  label: `Unplayed (${editions.length - completedCount})`,
                },
                { id: 'completed', label: `Played (${completedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  filter === tab.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="rounded-xl border border-[#EAE7DF] bg-[#FAF9F5] px-4 py-3 text-xs leading-relaxed text-zinc-600">
            Progress is stored in browser storage only, so it will disappear if
            browser data is cleared and cannot carry over to other browsers or
            devices.
          </p>
        </div>

        {/* Lineup List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 sm:px-8">
          {filteredEditions.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              {filter === 'unplayed'
                ? 'You have played every lineup in the archive.'
                : 'No played lineups yet—pick any lineup to start.'}
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#EFECE4]">
                {visibleEditions.map((edition) => {
                  const record = history[edition.dateKey];
                  const isCompleted = Boolean(record?.completed);

                  return (
                    <li
                      key={edition.dateKey}
                      className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm">
                          <span className="font-mono-tabular font-bold text-zinc-950">
                            Lineup #{edition.editionNumber}
                          </span>
                          <span aria-hidden="true" className="text-zinc-400">
                            ·
                          </span>
                          <span className="font-medium text-zinc-800">
                            {edition.dateLabel}
                          </span>
                          {edition.isToday && (
                            <>
                              <span aria-hidden="true" className="text-zinc-400">
                                ·
                              </span>
                              <span className="text-xs font-semibold text-blue-700">
                                Today
                              </span>
                            </>
                          )}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-zinc-500">
                          <span className="font-medium text-zinc-700">
                            {edition.difficulty.dayName} (
                            {edition.difficulty.tierLabel})
                          </span>
                          <span aria-hidden="true">·</span>
                          {isCompleted && record ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-mono-tabular">
                                Played · {record.result.totalScore}/
                                {record.result.maxScore} pts
                              </span>
                            </span>
                          ) : (
                            <span>Unplayed</span>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isCompleted ? (
                          <button
                            type="button"
                            onClick={() => onSelectEdition(edition.dateKey)}
                            className="inline-flex items-center justify-center rounded-lg border border-[#D8D4CA] bg-white px-3 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            <span>Result</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectEdition(edition.dateKey)}
                            className="inline-flex items-center justify-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                          >
                            <span>Play</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {hasMore && (
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EFECE4] pt-4">
                  <span className="font-mono-tabular text-xs text-zinc-500">
                    Showing {visibleEditions.length} of{' '}
                    {filteredEditions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex items-center justify-center rounded-lg border border-[#D8D4CA] bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Show more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
