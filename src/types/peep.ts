export type SkinToneId =
  | 'porcelain'
  | 'peach'
  | 'warm_sand'
  | 'golden_tan'
  | 'sienna'
  | 'espresso';

export type HairStyleId =
  | 'short_crop'
  | 'curly_afro'
  | 'long_wavy'
  | 'beanie';

export type HairColorId =
  | 'jet_black'
  | 'espresso_brown'
  | 'chestnut'
  | 'ginger'
  | 'golden_blonde'
  | 'silver_grey'
  | 'cobalt_teal';

export type FaceExpressionId = 'calm';

export type GlassesStyleId =
  | 'none'
  | 'black_round'
  | 'tortoise_square'
  | 'wire_aviator'
  | 'dark_sunglasses'
  | 'cat_eye'
  | 'monocle';

export type FacialHairId =
  | 'none'
  | 'mustache'
  | 'handlebar'
  | 'goatee'
  | 'full_beard'
  | 'stubble';

export type ClothingStyleId =
  | 'striped_jumper'
  | 'hoodie'
  | 'turtleneck'
  | 'polo'
  | 'blazer'
  | 'overalls'
  | 'cardigan'
  | 'crewneck_tee';

export type ClothingColorId =
  | 'navy'
  | 'mustard'
  | 'crimson'
  | 'sage'
  | 'charcoal'
  | 'terracotta'
  | 'cobalt'
  | 'cream';

export type ExtraDetailId =
  | 'none'
  | 'scarf'
  | 'headphones'
  | 'hoop_earrings'
  | 'freckles'
  | 'bowtie';

export interface PeepConfig {
  skinTone: SkinToneId;
  hairStyle: HairStyleId;
  hairColor: HairColorId;
  face: FaceExpressionId;
  glasses: GlassesStyleId;
  facialHair: FacialHairId;
  clothingStyle: ClothingStyleId;
  clothingColor: ClothingColorId;
  extra: ExtraDetailId;
}

export interface CharacterCard {
  id: string;
  name: string;
  speechBubble?: string;
  backdropHex: string;
  peep: PeepConfig;
}

export interface DailyPrompt {
  targetIndex: number;
  targetId: string;
  headline: string;
  subtext: string;
  clueType: 'name' | 'speech' | 'position';
}

export type DifficultyLevelId =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface DifficultyConfig {
  id: DifficultyLevelId;
  dayName: string;
  tierLabel: string;
  characterCount: number;
  maxOptionalTraits: 1 | 2 | 3;
  optionalChance: number;
  summary: string;
}

export interface DailyLineup {
  seedKey: string;
  editionNumber: number;
  dateLabel: string;
  isDaily: boolean;
  difficulty: DifficultyConfig;
  characters: CharacterCard[];
  prompt: DailyPrompt;
}

export type TraitKey =
  | 'skinTone'
  | 'hairStyle'
  | 'hairColor'
  | 'glasses'
  | 'facialHair'
  | 'clothingStyle'
  | 'clothingColor'
  | 'extra';

export type MatchStatus = 'exact' | 'close' | 'miss' | 'omitted';

export interface TraitScore {
  traitKey: TraitKey;
  traitLabel: string;
  expectedLabel: string;
  guessLabel: string;
  pointsEarned: number;
  maxPoints: number;
  status: MatchStatus;
  note?: string;
}

export interface EvaluationResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  exactCount: number;
  closeCount: number;
  activeTraitCount: number;
  traitScores: TraitScore[];
  gradeLabel: string;
}

export interface DailyProgress {
  dateKey: string;
  completed: boolean;
  percentage: number;
  guess: PeepConfig;
  result: EvaluationResult;
  observationSeconds: number;
}

export interface PlayerStats {
  gamesPlayed: number;
  dailyStreak: number;
  lastCompletedDate: string | null;
  bestScore: number;
  totalScoreSum: number;
  history: Record<string, DailyProgress>;
}

export type GameState = 'TITLE_MENU' | 'OBSERVING' | 'RECREATING' | 'RESULT';
export type BuilderCategory =
  | 'skin'
  | 'hair'
  | 'glasses'
  | 'facialHair'
  | 'clothing'
  | 'extra';
