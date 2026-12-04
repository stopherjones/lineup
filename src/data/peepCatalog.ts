import {
  ArchiveEditionSummary,
  CharacterCard,
  ClothingColorId,
  ClothingStyleId,
  DailyLineup,
  DailyPrompt,
  DifficultyConfig,
  DifficultyLevelId,
  ExtraDetailId,
  FaceExpressionId,
  FacialHairId,
  GlassesStyleId,
  HairColorId,
  HairStyleId,
  PeepConfig,
  SkinToneId,
} from '../types/peep';
import {
  AssignedSpeech,
  assignLineupDialogue,
  getSingleCharacterSpeech,
} from './dialogueEngine';

export interface SwatchOption<T extends string> {
  id: T;
  label: string;
  hex: string;
  shadowHex?: string;
}

export interface LabelOption<T extends string> {
  id: T;
  label: string;
  description?: string;
}

export const WEEKLY_DIFFICULTIES: Record<DifficultyLevelId, DifficultyConfig> = {
  monday: {
    id: 'monday',
    dayName: 'Monday',
    tierLabel: 'Easy',
    characterCount: 3,
    optionalTraitCount: 0,
    summary: '3 characters · skin, hair & clothing only',
  },
  tuesday: {
    id: 'tuesday',
    dayName: 'Tuesday',
    tierLabel: 'Light',
    characterCount: 3,
    optionalTraitCount: 1,
    summary: '3 characters · +1 extra element',
  },
  wednesday: {
    id: 'wednesday',
    dayName: 'Wednesday',
    tierLabel: 'Moderate',
    characterCount: 4,
    optionalTraitCount: 0,
    summary: '4 characters · skin, hair & clothing only',
  },
  thursday: {
    id: 'thursday',
    dayName: 'Thursday',
    tierLabel: 'Medium',
    characterCount: 4,
    optionalTraitCount: 1,
    summary: '4 characters · +1 extra element',
  },
  friday: {
    id: 'friday',
    dayName: 'Friday',
    tierLabel: 'Tricky',
    characterCount: 5,
    optionalTraitCount: 1,
    summary: '5 characters · +1 extra element',
  },
  saturday: {
    id: 'saturday',
    dayName: 'Saturday',
    tierLabel: 'Hard',
    characterCount: 6,
    optionalTraitCount: 1,
    summary: '6 characters · +1 extra element',
  },
  sunday: {
    id: 'sunday',
    dayName: 'Sunday',
    tierLabel: 'Expert',
    characterCount: 6,
    optionalTraitCount: 2,
    summary: '6 characters · +2 extra elements',
  },
};

const JS_DAY_TO_DIFFICULTY: DifficultyLevelId[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export function getDifficultyForDate(dateKey: string): DifficultyConfig {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const id = JS_DAY_TO_DIFFICULTY[dt.getDay()] ?? 'wednesday';
  return WEEKLY_DIFFICULTIES[id];
}

export const SKIN_TONES: SwatchOption<SkinToneId>[] = [
  { id: 'porcelain', label: 'Porcelain', hex: '#FCE7DC', shadowHex: '#ECC7B4' },
  { id: 'peach', label: 'Warm Peach', hex: '#F7C9AC', shadowHex: '#DFA582' },
  { id: 'warm_sand', label: 'Warm Sand', hex: '#E5B28A', shadowHex: '#C99066' },
  { id: 'golden_tan', label: 'Golden Tan', hex: '#C68858', shadowHex: '#A6693D' },
  { id: 'sienna', label: 'Rich Sienna', hex: '#935834', shadowHex: '#733F20' },
  { id: 'espresso', label: 'Deep Espresso', hex: '#5D3522', shadowHex: '#422214' },
];

export const HAIR_STYLES: LabelOption<HairStyleId>[] = [
  { id: 'short_crop', label: 'Short Crop' },
  { id: 'curly_afro', label: 'Curly Afro' },
  { id: 'long_wavy', label: 'Long Wavy' },
  { id: 'beanie', label: 'Knit Beanie' },
];

export const HAIR_COLORS: SwatchOption<HairColorId>[] = [
  { id: 'jet_black', label: 'Jet Black', hex: '#1F1F24' },
  { id: 'espresso_brown', label: 'Dark Brown', hex: '#4A2F21' },
  { id: 'chestnut', label: 'Chestnut', hex: '#7F4A2B' },
  { id: 'ginger', label: 'Copper Ginger', hex: '#C2592B' },
  { id: 'golden_blonde', label: 'Golden Blonde', hex: '#E0B24C' },
  { id: 'silver_grey', label: 'Silver Grey', hex: '#B4B8C2' },
  { id: 'cobalt_teal', label: 'Teal Dye', hex: '#1E7A8C' },
];

export const FACE_EXPRESSIONS: LabelOption<FaceExpressionId>[] = [
  { id: 'calm', label: 'Calm Neutral' },
];

export const GLASSES_STYLES: LabelOption<GlassesStyleId>[] = [
  { id: 'none', label: 'No Glasses' },
  { id: 'black_round', label: 'Black Round' },
  { id: 'tortoise_square', label: 'Tortoise Square' },
  { id: 'wire_aviator', label: 'Wire Aviators' },
  { id: 'dark_sunglasses', label: 'Dark Sunglasses' },
  { id: 'cat_eye', label: 'Crimson Cat-Eye' },
  { id: 'monocle', label: 'Gold Monocle' },
  { id: 'retro_3d', label: 'Retro 3D' },
];

export const FACIAL_HAIR_STYLES: LabelOption<FacialHairId>[] = [
  { id: 'none', label: 'Clean Shaven' },
  { id: 'handlebar', label: 'Handlebar' },
  { id: 'goatee', label: 'Goatee' },
  { id: 'full_beard', label: 'Full Beard' },
];

export const CLOTHING_STYLES: LabelOption<ClothingStyleId>[] = [
  { id: 'striped_jumper', label: 'Striped Jumper' },
  { id: 'hoodie', label: 'Cozy Hoodie' },
  { id: 'turtleneck', label: 'Turtleneck' },
  { id: 'polo', label: 'Collared Polo' },
  { id: 'blazer', label: 'Blazer & Tie' },
  { id: 'overalls', label: 'Overalls' },
  { id: 'cardigan', label: 'Button Cardigan' },
  { id: 'crewneck_tee', label: 'Crewneck Tee' },
];

export const CLOTHING_COLORS: SwatchOption<ClothingColorId>[] = [
  { id: 'navy', label: 'Deep Navy', hex: '#23395D', shadowHex: '#17263F' },
  { id: 'mustard', label: 'Mustard Gold', hex: '#D99B26', shadowHex: '#B37B15' },
  { id: 'crimson', label: 'Crimson Red', hex: '#C0392B', shadowHex: '#962A1F' },
  { id: 'sage', label: 'Sage Green', hex: '#4F775E', shadowHex: '#3A5945' },
  { id: 'charcoal', label: 'Charcoal', hex: '#383B42', shadowHex: '#25282E' },
  { id: 'terracotta', label: 'Rust Clay', hex: '#C46243', shadowHex: '#9E4B31' },
  { id: 'cobalt', label: 'Cobalt Blue', hex: '#2C63C9', shadowHex: '#1E4999' },
  { id: 'cream', label: 'Oat Cream', hex: '#EAE4D3', shadowHex: '#CEC6B2' },
];

export const EXTRA_DETAILS: LabelOption<ExtraDetailId>[] = [
  { id: 'none', label: 'None' },
  { id: 'scarf', label: 'Knit Scarf' },
  { id: 'headphones', label: 'Headphones' },
  { id: 'hoop_earrings', label: 'Gold Hoops' },
  { id: 'bowtie', label: 'Crisp Bowtie' },
  { id: 'backpack', label: 'Backpack' },
];

export const DEFAULT_PEEP: PeepConfig = {
  skinTone: 'warm_sand',
  hairStyle: 'short_crop',
  hairColor: 'espresso_brown',
  face: 'calm',
  glasses: 'none',
  facialHair: 'none',
  clothingStyle: 'crewneck_tee',
  clothingColor: 'cobalt',
  extra: 'none',
};

const MASCULINE_NAMES = [
  'Tom',
  'Arthur',
  'Leo',
  'Felix',
  'Hugo',
  'Milo',
  'Julian',
  'Omar',
  'Bram',
  'Dante',
  'Soren',
  'Theo',
];

const FEMININE_NAMES = [
  'Maya',
  'Cleo',
  'Nadia',
  'Priya',
  'Iris',
  'Zoe',
  'Clara',
  'Nora',
  'Tessa',
  'Elena',
  'June',
  'Hannah',
];

const GENDER_NEUTRAL_NAMES = ['Sam', 'Wren', 'Alex', 'Rowan', 'Charlie', 'Morgan'];

const BACKDROP_SWATCHES = [
  '#EAE6DC',
  '#E3EAF0',
  '#E6ECE4',
  '#F2E7DF',
  '#EAE5EE',
  '#EFEAD8',
];

const ORDINAL_WORDS = ['1st', '2nd', '3rd', '4th', '5th', '6th'];

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const LAUNCH_DATE_KEY = '2026-12-01';

export function getEditionNumber(dateKey: string): number {
  const epoch = new Date(`${LAUNCH_DATE_KEY}T00:00:00Z`).getTime();
  const current = new Date(`${dateKey}T00:00:00Z`).getTime();
  const diffDays = Math.floor((current - epoch) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

export function getArchiveEditions(todayKey: string): ArchiveEditionSummary[] {
  const [startY, startM, startD] = LAUNCH_DATE_KEY.split('-').map(Number);
  const [endY, endM, endD] = todayKey.split('-').map(Number);

  const cursor = new Date(endY, endM - 1, endD);
  const launch = new Date(startY, startM - 1, startD);
  const editions: ArchiveEditionSummary[] = [];

  // Guard against unexpected system clocks before launch date
  if (cursor < launch) {
    return [
      {
        editionNumber: 1,
        dateKey: todayKey,
        dateLabel: formatReadableDate(todayKey),
        difficulty: getDifficultyForDate(todayKey),
        isToday: true,
      },
    ];
  }

  while (cursor >= launch) {
    const key = getLocalDateKey(cursor);
    editions.push({
      editionNumber: getEditionNumber(key),
      dateKey: key,
      dateLabel: formatReadableDate(key),
      difficulty: getDifficultyForDate(key),
      isToday: key === todayKey,
    });
    cursor.setDate(cursor.getDate() - 1);
  }

  return editions;
}

export function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr: string): () => number {
  let a = hashString(seedStr);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getLabel<T extends string>(
  list: { id: T; label: string }[],
  id: T
): string {
  return list.find((item) => item.id === id)?.label ?? id;
}

type PresentationArchetype = 'masc' | 'fem';

function pickArchetype(rng: () => number): PresentationArchetype {
  return rng() < 0.5 ? 'masc' : 'fem';
}

function pickNameForPeep(
  rng: () => number,
  usedNames: Set<string>,
  archetype: PresentationArchetype,
  peep: PeepConfig
): string {
  let pool: string[];

  if (peep.hairStyle === 'short_crop' || peep.facialHair !== 'none') {
    pool = MASCULINE_NAMES;
  } else if (peep.hairStyle === 'long_wavy') {
    pool = FEMININE_NAMES;
  } else if (archetype === 'masc') {
    pool =
      rng() < 0.9
        ? MASCULINE_NAMES
        : [...MASCULINE_NAMES, ...GENDER_NEUTRAL_NAMES];
  } else {
    pool =
      rng() < 0.9
        ? FEMININE_NAMES
        : [...FEMININE_NAMES, ...GENDER_NEUTRAL_NAMES];
  }

  const available = pool.filter((n) => !usedNames.has(n));
  const fallbackPool = [
    ...(archetype === 'masc' ? MASCULINE_NAMES : FEMININE_NAMES),
    ...GENDER_NEUTRAL_NAMES,
    ...MASCULINE_NAMES,
    ...FEMININE_NAMES,
  ].filter((n) => !usedNames.has(n));

  const name = pick(available.length > 0 ? available : fallbackPool, rng);
  usedNames.add(name);
  return name;
}

function generateDistinctPeep(
  rng: () => number,
  existing: CharacterCard[],
  difficulty: DifficultyConfig,
  archetype: PresentationArchetype
): PeepConfig {
  const pickHairForArchetype = (): HairStyleId => {
    if (archetype === 'masc') {
      return pick(
        [
          'short_crop',
          'short_crop',
          'short_crop',
          'short_crop',
          'beanie',
          'beanie',
          'beanie',
          'curly_afro',
        ],
        rng
      );
    }
    return pick(
      [
        'long_wavy',
        'long_wavy',
        'long_wavy',
        'long_wavy',
        'curly_afro',
        'curly_afro',
        'curly_afro',
        'beanie',
      ],
      rng
    );
  };

  for (let attempt = 0; attempt < 45; attempt++) {
    const hairStyle = pickHairForArchetype();
    const hairColor = pick(HAIR_COLORS, rng).id;
    const clothingStyle = pick(CLOTHING_STYLES, rng).id;
    const clothingColor = pick(CLOTHING_COLORS, rng).id;
    const skinTone = pick(SKIN_TONES, rng).id;

    // Pick exact number of optional elements specified by the day's difficulty
    const availableSlots = shuffle(
      (['glasses', 'facialHair', 'extra'] as const).filter((slot) => {
        if (slot === 'facialHair' && archetype === 'fem') return false;
        return true;
      }),
      rng
    );

    const chosenSlots = availableSlots.slice(0, difficulty.optionalTraitCount);

    let glasses: GlassesStyleId = 'none';
    let facialHair: FacialHairId = 'none';
    let extra: ExtraDetailId = 'none';

    for (const slot of chosenSlots) {
      if (slot === 'glasses') {
        const glassesPool = GLASSES_STYLES.filter((g) => {
          if (g.id === 'none') return false;
          if (archetype === 'masc' && g.id === 'cat_eye') return rng() < 0.15;
          return true;
        });
        glasses = pick(glassesPool, rng).id;
      } else if (slot === 'facialHair') {
        const fhPool = FACIAL_HAIR_STYLES.filter((f) => f.id !== 'none');
        facialHair = pick(fhPool, rng).id;
      } else if (slot === 'extra') {
        const extraPool = EXTRA_DETAILS.filter((e) => {
          if (e.id === 'none') return false;
          if (archetype === 'masc' && e.id === 'hoop_earrings') {
            return rng() < 0.15;
          }
          return true;
        });
        extra = pick(extraPool, rng).id;
      }
    }

    const duplicateOutfit = existing.some(
      (c) =>
        c.peep.clothingStyle === clothingStyle &&
        c.peep.clothingColor === clothingColor
    );
    const duplicateHairAndSkin = existing.some(
      (c) => c.peep.hairStyle === hairStyle && c.peep.skinTone === skinTone
    );

    if (!duplicateOutfit && (attempt > 20 || !duplicateHairAndSkin)) {
      return {
        skinTone,
        hairStyle,
        hairColor,
        face: 'calm',
        glasses,
        facialHair,
        clothingStyle,
        clothingColor,
        extra,
      };
    }
  }

  return {
    skinTone: pick(SKIN_TONES, rng).id,
    hairStyle: pickHairForArchetype(),
    hairColor: pick(HAIR_COLORS, rng).id,
    face: 'calm',
    glasses: 'none',
    facialHair: 'none',
    clothingStyle: pick(CLOTHING_STYLES, rng).id,
    clothingColor: pick(CLOTHING_COLORS, rng).id,
    extra: 'none',
  };
}

function buildPrompt(
  characters: CharacterCard[],
  speechMap: Map<number, AssignedSpeech>,
  rng: () => number
): DailyPrompt {
  const candidateClues: DailyPrompt[] = [];

  characters.forEach((char, index) => {
    candidateClues.push({
      targetIndex: index,
      targetId: char.id,
      headline: `Describe ${char.name} from memory.`,
      subtext: `Recreate ${char.name}'s appearance—from skin tone and hair to clothing and details.`,
      clueType: 'name',
    });

    const speech = speechMap.get(index);
    if (speech && !speech.spoilsOwnTrait) {
      candidateClues.push({
        targetIndex: index,
        targetId: char.id,
        headline: `Who said: "${speech.text}"`,
        subtext:
          'Recreate the character who spoke this line during the lineup.',
        clueType: 'speech',
      });
    }

    const ordinal = ORDINAL_WORDS[index] ?? `#${index + 1}`;
    candidateClues.push({
      targetIndex: index,
      targetId: char.id,
      headline:
        index === characters.length - 1
          ? 'Describe the final person in the lineup.'
          : `Describe the ${ordinal} person in the lineup.`,
      subtext:
        'Rebuild everything you remember about them—skin tone, hair, outfit, and accessories.',
      clueType: 'position',
    });
  });

  return pick(candidateClues, rng);
}

export function generateLineup(
  seedKey: string,
  isDaily: boolean,
  overrideDifficultyId?: DifficultyLevelId
): DailyLineup {
  const difficulty = overrideDifficultyId
    ? WEEKLY_DIFFICULTIES[overrideDifficultyId]
    : isDaily
      ? getDifficultyForDate(seedKey)
      : WEEKLY_DIFFICULTIES.thursday;

  const rng = createRng(`lineup-daily-v5::${seedKey}::${difficulty.id}`);
  const backdrops = shuffle(BACKDROP_SWATCHES, rng);
  const usedNames = new Set<string>();
  const characters: CharacterCard[] = [];

  for (let i = 0; i < difficulty.characterCount; i++) {
    const archetype = pickArchetype(rng);
    const peep = generateDistinctPeep(rng, characters, difficulty, archetype);
    const name = pickNameForPeep(rng, usedNames, archetype, peep);
    characters.push({
      id: `${seedKey}-char-${i}`,
      name,
      backdropHex: backdrops[i % backdrops.length],
      peep,
    });
  }

  const speechMap = assignLineupDialogue(characters, rng);
  speechMap.forEach((speech, idx) => {
    characters[idx].speechBubble = speech.text;
  });

  const prompt = buildPrompt(characters, speechMap, rng);

  return {
    seedKey,
    editionNumber: isDaily ? getEditionNumber(seedKey) : 0,
    dateLabel: isDaily ? formatReadableDate(seedKey) : 'Practice Run',
    isDaily,
    difficulty,
    characters,
    prompt,
  };
}

export function generateDailyExampleCharacter(
  dateKey: string,
  excludeNames: string[] = []
): CharacterCard {
  const rng = createRng(`lineup-daily-example-v1::${dateKey}`);
  const usedNames = new Set<string>(excludeNames);
  const archetype = pickArchetype(rng);
  const showcaseDifficulty =
    rng() < 0.5 ? WEEKLY_DIFFICULTIES.thursday : WEEKLY_DIFFICULTIES.sunday;
  const peep = generateDistinctPeep(rng, [], showcaseDifficulty, archetype);
  const name = pickNameForPeep(rng, usedNames, archetype, peep);
  const backdropHex = pick(BACKDROP_SWATCHES, rng);
  const speechBubble = getSingleCharacterSpeech(peep, rng);

  return {
    id: `example-${dateKey}`,
    name,
    backdropHex,
    peep,
    speechBubble,
  };
}
