import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BuilderStudio } from './components/BuilderStudio';
import { CarouselStage } from './components/CarouselStage';
import { PeepPortrait } from './components/PeepPortrait';
import { ResultView } from './components/ResultView';
import { RulesModal } from './components/RulesModal';
import { TopBar } from './components/TopBar';
import {
  generateDailyExampleCharacter,
  generateLineup,
  getLocalDateKey,
} from './data/peepCatalog';
import {
  DailyLineup,
  DailyProgress,
  DifficultyLevelId,
  EvaluationResult,
  GameState,
  PeepConfig,
  PlayerStats,
} from './types/peep';
import { evaluateRecreation } from './utils/scoring';
import { soundFx } from './utils/sound';

const STORAGE_KEY = 'lineup_daily_stats_v4';

const INITIAL_STATS: PlayerStats = {
  gamesPlayed: 0,
  dailyStreak: 0,
  lastCompletedDate: null,
  bestScore: 0,
  totalScoreSum: 0,
  history: {},
};

const PRACTICE_TIERS: { id: DifficultyLevelId; label: string }[] = [
  { id: 'monday', label: 'Easy (3)' },
  { id: 'thursday', label: 'Medium (4)' },
  { id: 'friday', label: 'Tricky (5)' },
  { id: 'sunday', label: 'Expert (6)' },
];

function loadStats(): PlayerStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATS;
    return { ...INITIAL_STATS, ...JSON.parse(raw) };
  } catch {
    return INITIAL_STATS;
  }
}

function saveStats(stats: PlayerStats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export default function App() {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const dailyLineup = useMemo(() => generateLineup(todayKey, true), [todayKey]);
  const exampleCharacter = useMemo(
    () =>
      generateDailyExampleCharacter(
        todayKey,
        dailyLineup.characters.map((c) => c.name)
      ),
    [todayKey, dailyLineup]
  );

  const [stats, setStats] = useState<PlayerStats>(() => loadStats());
  const [activeLineup, setActiveLineup] = useState<DailyLineup>(dailyLineup);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [practiceDifficulty, setPracticeDifficulty] =
    useState<DifficultyLevelId>('thursday');
  const [observationSeconds, setObservationSeconds] = useState<number>(0);
  const [submittedGuess, setSubmittedGuess] = useState<PeepConfig | null>(null);
  const [submittedResult, setSubmittedResult] =
    useState<EvaluationResult | null>(null);

  const [rulesOpen, setRulesOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    soundFx.muted = muted;
  }, [muted]);

  const todayRecord: DailyProgress | undefined = stats.history[todayKey];

  const startDailyRun = () => {
    soundFx.playCardFlip();
    setActiveLineup(dailyLineup);
    if (todayRecord?.completed) {
      setSubmittedGuess(todayRecord.guess);
      setSubmittedResult(todayRecord.result);
      setObservationSeconds(todayRecord.observationSeconds);
      setGameState('RESULT');
      return;
    }
    setSubmittedGuess(null);
    setSubmittedResult(null);
    setGameState('OBSERVING');
  };

  const startPracticeRun = (tierId: DifficultyLevelId = practiceDifficulty) => {
    soundFx.playCardFlip();
    const randomSeed = `practice-${Date.now()}-${Math.floor(
      Math.random() * 100000
    )}`;
    const practice = generateLineup(randomSeed, false, tierId);
    setActiveLineup(practice);
    setSubmittedGuess(null);
    setSubmittedResult(null);
    setGameState('OBSERVING');
  };

  const goDailyHome = () => {
    setActiveLineup(dailyLineup);
    setGameState('TITLE_MENU');
  };

  const handleObservationComplete = (elapsedSeconds: number) => {
    setObservationSeconds(elapsedSeconds);
    setGameState('RECREATING');
  };

  const handleRecreationSubmit = (guess: PeepConfig) => {
    const target = activeLineup.characters[activeLineup.prompt.targetIndex].peep;
    const evaluation = evaluateRecreation(target, guess);
    soundFx.playResult(evaluation.percentage);

    setSubmittedGuess(guess);
    setSubmittedResult(evaluation);
    setGameState('RESULT');

    setStats((prev) => {
      const isNewDailyCompletion =
        activeLineup.isDaily && !prev.history[todayKey]?.completed;

      let nextStreak = prev.dailyStreak;
      let nextLastCompleted = prev.lastCompletedDate;

      if (isNewDailyCompletion) {
        const yesterdayKey = getPreviousDateKey(todayKey);
        nextStreak =
          prev.lastCompletedDate === yesterdayKey ? prev.dailyStreak + 1 : 1;
        nextLastCompleted = todayKey;
      }

      const nextStats: PlayerStats = {
        gamesPlayed: prev.gamesPlayed + 1,
        dailyStreak: nextStreak,
        lastCompletedDate: nextLastCompleted,
        bestScore: Math.max(prev.bestScore, evaluation.totalScore),
        totalScoreSum: prev.totalScoreSum + evaluation.percentage,
        history: activeLineup.isDaily
          ? {
              ...prev.history,
              [todayKey]: {
                dateKey: todayKey,
                completed: true,
                percentage: evaluation.percentage,
                guess,
                result: evaluation,
                observationSeconds,
              },
            }
          : prev.history,
      };
      saveStats(nextStats);
      return nextStats;
    });
  };

  const avgAccuracy =
    stats.gamesPlayed > 0
      ? `${Math.round(stats.totalScoreSum / stats.gamesPlayed)}%`
      : '—';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-zinc-900">
      <TopBar
        onGoDaily={goDailyHome}
        onOpenRules={() => setRulesOpen(true)}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
      />

      <main className="flex-1 sketchbook-grid">
        {gameState === 'TITLE_MENU' && (
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            {/* Hero Split */}
            <div className="grid items-stretch gap-8 lg:grid-cols-12">
              {/* Left Editorial Briefing */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#DDD9CE] bg-white p-7 shadow-sm sm:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                    <span>Edition #{dailyLineup.editionNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dailyLineup.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-zinc-800">
                      {dailyLineup.difficulty.dayName} (
                      {dailyLineup.difficulty.tierLabel})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {dailyLineup.difficulty.characterCount} Characters
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>10s each</span>
                  </div>

                  <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl text-balance leading-[1.12]">
                    Look at the lineup of people. Recreate one from memory.
                  </h1>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
                    Watch each 10-second portrait closely, then recreate the
                    target character from memory.
                  </p>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-500">
                    Difficulty builds across the week from Monday&apos;s 3-person
                    warm-up to Sunday&apos;s 6-person expert lineup.
                  </p>
                </div>

                {/* Primary Daily Action + Practice Section */}
                <div className="mt-8">
                  <div className="flex flex-wrap items-center gap-3">
                    {todayRecord?.completed ? (
                      <button
                        type="button"
                        onClick={startDailyRun}
                        className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>
                          View Today&apos;s Result (
                          {todayRecord.result.totalScore}/
                          {todayRecord.result.maxScore} pts)
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={startDailyRun}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        <span>Start Today&apos;s Lineup</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {/* Practice Difficulty Selector + Start practice button */}
                  <div className="mt-6 border-t border-[#EAE7DF] pt-5">
                    <span className="block text-xs font-semibold text-zinc-700 mb-2">
                      Practice Run Difficulty
                    </span>
                    <div
                      role="group"
                      aria-label="Practice run difficulty"
                      className="inline-flex flex-wrap rounded-xl bg-[#F3F1EC] p-1 gap-1"
                    >
                      {PRACTICE_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setPracticeDifficulty(tier.id)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            practiceDifficulty === tier.id
                              ? 'bg-white text-zinc-950 shadow-sm'
                              : 'text-zinc-600 hover:text-zinc-950'
                          }`}
                        >
                          {tier.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => startPracticeRun()}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#D8D4CA] bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 hover:border-zinc-400 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <span>Start practice</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Example Showcase */}
              <div className="lg:col-span-5 flex flex-col rounded-2xl border border-[#DDD9CE] bg-white p-7 shadow-sm sm:p-8">
                <div className="text-xs font-medium text-zinc-500">
                  <span>Example</span>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center py-5">
                  <div className="w-full max-w-[235px] overflow-hidden rounded-2xl border-2 border-zinc-900 bg-[#F3F1EC] p-2">
                    <PeepPortrait
                      peep={exampleCharacter.peep}
                      backdropHex={exampleCharacter.backdropHex}
                      className="aspect-[320/340] w-full"
                    />
                  </div>
                  <p className="font-display mt-3.5 text-2xl font-bold tracking-tight text-zinc-950">
                    {exampleCharacter.name}
                  </p>
                  {exampleCharacter.speechBubble && (
                    <div className="mt-3 w-full rounded-xl border-2 border-zinc-900 bg-[#FAF9F5] px-4 py-3 text-center">
                      <p className="text-sm font-medium text-zinc-900">
                        &ldquo;{exampleCharacter.speechBubble}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 4-Column Stat Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#DDD9CE] bg-white px-5 py-4">
                <p className="text-xs font-medium text-zinc-500">Daily Streak</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-zinc-950">
                  {stats.dailyStreak}{' '}
                  <span className="text-sm font-normal text-zinc-500">
                    {stats.dailyStreak === 1 ? 'day' : 'days'}
                  </span>
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDD9CE] bg-white px-5 py-4">
                <p className="text-xs font-medium text-zinc-500">
                  Cases Completed
                </p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-zinc-950">
                  {stats.gamesPlayed}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDD9CE] bg-white px-5 py-4">
                <p className="text-xs font-medium text-zinc-500">Best Score</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-zinc-950">
                  {stats.bestScore > 0 ? `${stats.bestScore} pts` : '—'}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDD9CE] bg-white px-5 py-4">
                <p className="text-xs font-medium text-zinc-500">
                  Average Score
                </p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-zinc-950">
                  {avgAccuracy}
                </p>
              </div>
            </div>
          </div>
        )}

        {gameState === 'OBSERVING' && (
          <CarouselStage
            key={activeLineup.seedKey}
            characters={activeLineup.characters}
            dateLabel={activeLineup.dateLabel}
            editionNumber={activeLineup.editionNumber}
            isDaily={activeLineup.isDaily}
            difficulty={activeLineup.difficulty}
            onComplete={handleObservationComplete}
          />
        )}

        {gameState === 'RECREATING' && (
          <BuilderStudio
            prompt={activeLineup.prompt}
            dateLabel={activeLineup.dateLabel}
            editionNumber={activeLineup.editionNumber}
            isDaily={activeLineup.isDaily}
            onSubmit={handleRecreationSubmit}
          />
        )}

        {gameState === 'RESULT' && submittedGuess && submittedResult && (
          <ResultView
            lineup={activeLineup}
            guess={submittedGuess}
            result={submittedResult}
            observationSeconds={observationSeconds}
            onPlayPractice={() => startPracticeRun()}
          />
        )}
      </main>

      <footer className="border-t border-[#E2DFD7] bg-[#F7F5F0] py-6 px-4 text-center sm:px-6">
        <p className="mx-auto max-w-3xl text-xs leading-relaxed text-zinc-600">
          Open-source personal web project built by me, Chris Jones
          (stopherjones). For more information, see{' '}
          <a
            href="https://stopherjones.github.io/about.html"
            className="font-medium text-zinc-900 underline underline-offset-2 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            About Me
          </a>
        </p>
        <p className="mx-auto mt-2 max-w-3xl text-[11px] leading-relaxed text-zinc-500">
          Privacy statement: Lineup is a non-commercial, daily, browser-based
          observation and memory game. No personal data is asked for or
          collected. There are no ads, and no cookies, tracking or analytical
          tools. Streaks and scores are saved only in your browser&apos;s local
          storage.
        </p>
      </footer>

      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
