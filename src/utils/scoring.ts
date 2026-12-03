import {
  CLOTHING_COLORS,
  CLOTHING_STYLES,
  EXTRA_DETAILS,
  FACIAL_HAIR_STYLES,
  GLASSES_STYLES,
  HAIR_COLORS,
  HAIR_STYLES,
  SKIN_TONES,
  getLabel,
} from '../data/peepCatalog';
import {
  EvaluationResult,
  MatchStatus,
  PeepConfig,
  SkinToneId,
  TraitScore,
} from '../types/peep';

const SKIN_ORDER: SkinToneId[] = [
  'porcelain',
  'peach',
  'warm_sand',
  'golden_tan',
  'sienna',
  'espresso',
];

const GLASSES_GROUPS: Record<string, string> = {
  black_round: 'prescription',
  tortoise_square: 'prescription',
  wire_aviator: 'prescription',
  cat_eye: 'prescription',
  dark_sunglasses: 'shades',
  monocle: 'specialty',
  retro_3d: 'specialty',
};

export function evaluateRecreation(
  target: PeepConfig,
  guess: PeepConfig
): EvaluationResult {
  const traitScores: TraitScore[] = [];

  // 1. Skin Tone (12 pts, 6 pts if adjacent shade)
  const skinDiff = Math.abs(
    SKIN_ORDER.indexOf(target.skinTone) - SKIN_ORDER.indexOf(guess.skinTone)
  );
  const skinStatus: MatchStatus =
    skinDiff === 0 ? 'exact' : skinDiff === 1 ? 'close' : 'miss';
  const skinPts = skinDiff === 0 ? 12 : skinDiff === 1 ? 6 : 0;
  traitScores.push({
    traitKey: 'skinTone',
    traitLabel: 'Skin Tone',
    expectedLabel: getLabel(SKIN_TONES, target.skinTone),
    guessLabel: getLabel(SKIN_TONES, guess.skinTone),
    pointsEarned: skinPts,
    maxPoints: 12,
    status: skinStatus,
    note: skinStatus === 'close' ? 'Adjacent tone' : undefined,
  });

  // 2. Hair / Headgear Style (16 pts)
  const hairExact = target.hairStyle === guess.hairStyle;
  traitScores.push({
    traitKey: 'hairStyle',
    traitLabel: 'Hair & Headgear',
    expectedLabel: getLabel(HAIR_STYLES, target.hairStyle),
    guessLabel: getLabel(HAIR_STYLES, guess.hairStyle),
    pointsEarned: hairExact ? 16 : 0,
    maxPoints: 16,
    status: hairExact ? 'exact' : 'miss',
  });

  // 3. Hair / Hat Color (12 pts, 6 pts if close shade)
  const hairColorExact = target.hairColor === guess.hairColor;
  const darkHairSet = new Set(['jet_black', 'espresso_brown']);
  const warmHairSet = new Set(['chestnut', 'ginger']);
  const hairColorClose =
    !hairColorExact &&
    ((darkHairSet.has(target.hairColor) && darkHairSet.has(guess.hairColor)) ||
      (warmHairSet.has(target.hairColor) && warmHairSet.has(guess.hairColor)));
  traitScores.push({
    traitKey: 'hairColor',
    traitLabel: target.hairStyle === 'beanie' ? 'Hat Color' : 'Hair Color',
    expectedLabel: getLabel(HAIR_COLORS, target.hairColor),
    guessLabel: getLabel(HAIR_COLORS, guess.hairColor),
    pointsEarned: hairColorExact ? 12 : hairColorClose ? 6 : 0,
    maxPoints: 12,
    status: hairColorExact ? 'exact' : hairColorClose ? 'close' : 'miss',
    note: hairColorClose ? 'Close shade' : undefined,
  });

  // 4. Glasses / Eyewear (14 pts only if target wears glasses; 0/0 when none->none; -5 if falsely added)
  if (target.glasses === 'none') {
    const omitted = guess.glasses === 'none';
    traitScores.push({
      traitKey: 'glasses',
      traitLabel: 'Eyewear',
      expectedLabel: getLabel(GLASSES_STYLES, target.glasses),
      guessLabel: getLabel(GLASSES_STYLES, guess.glasses),
      pointsEarned: omitted ? 0 : -5,
      maxPoints: 0,
      status: omitted ? 'omitted' : 'miss',
      note: omitted ? 'Not worn' : 'Added extra item',
    });
  } else {
    const glassesExact = target.glasses === guess.glasses;
    const glassesClose =
      !glassesExact &&
      guess.glasses !== 'none' &&
      GLASSES_GROUPS[target.glasses] === GLASSES_GROUPS[guess.glasses];
    traitScores.push({
      traitKey: 'glasses',
      traitLabel: 'Eyewear',
      expectedLabel: getLabel(GLASSES_STYLES, target.glasses),
      guessLabel: getLabel(GLASSES_STYLES, guess.glasses),
      pointsEarned: glassesExact ? 14 : glassesClose ? 6 : 0,
      maxPoints: 14,
      status: glassesExact ? 'exact' : glassesClose ? 'close' : 'miss',
      note: glassesClose ? 'Right type, different frame' : undefined,
    });
  }

  // 5. Facial Hair (12 pts only if target has facial hair; 0/0 when none->none; -5 if falsely added)
  if (target.facialHair === 'none') {
    const omitted = guess.facialHair === 'none';
    traitScores.push({
      traitKey: 'facialHair',
      traitLabel: 'Facial Hair',
      expectedLabel: getLabel(FACIAL_HAIR_STYLES, target.facialHair),
      guessLabel: getLabel(FACIAL_HAIR_STYLES, guess.facialHair),
      pointsEarned: omitted ? 0 : -5,
      maxPoints: 0,
      status: omitted ? 'omitted' : 'miss',
      note: omitted ? 'Not present' : 'Added facial hair',
    });
  } else {
    const fhExact = target.facialHair === guess.facialHair;
    const fhClose = !fhExact && guess.facialHair !== 'none';
    traitScores.push({
      traitKey: 'facialHair',
      traitLabel: 'Facial Hair',
      expectedLabel: getLabel(FACIAL_HAIR_STYLES, target.facialHair),
      guessLabel: getLabel(FACIAL_HAIR_STYLES, guess.facialHair),
      pointsEarned: fhExact ? 12 : fhClose ? 6 : 0,
      maxPoints: 12,
      status: fhExact ? 'exact' : fhClose ? 'close' : 'miss',
      note: fhClose ? 'Different facial hair style' : undefined,
    });
  }

  // 6. Clothing Style (14 pts)
  const clothExact = target.clothingStyle === guess.clothingStyle;
  traitScores.push({
    traitKey: 'clothingStyle',
    traitLabel: 'Outfit Style',
    expectedLabel: getLabel(CLOTHING_STYLES, target.clothingStyle),
    guessLabel: getLabel(CLOTHING_STYLES, guess.clothingStyle),
    pointsEarned: clothExact ? 14 : 0,
    maxPoints: 14,
    status: clothExact ? 'exact' : 'miss',
  });

  // 7. Clothing Color (10 pts, 5 pts if same color family)
  const clothColorExact = target.clothingColor === guess.clothingColor;
  const blueFamily = new Set(['navy', 'cobalt']);
  const warmRedFamily = new Set(['crimson', 'terracotta']);
  const clothColorClose =
    !clothColorExact &&
    ((blueFamily.has(target.clothingColor) && blueFamily.has(guess.clothingColor)) ||
      (warmRedFamily.has(target.clothingColor) &&
        warmRedFamily.has(guess.clothingColor)));
  traitScores.push({
    traitKey: 'clothingColor',
    traitLabel: 'Outfit Color',
    expectedLabel: getLabel(CLOTHING_COLORS, target.clothingColor),
    guessLabel: getLabel(CLOTHING_COLORS, guess.clothingColor),
    pointsEarned: clothColorExact ? 10 : clothColorClose ? 5 : 0,
    maxPoints: 10,
    status: clothColorExact ? 'exact' : clothColorClose ? 'close' : 'miss',
    note: clothColorClose ? 'Close hue' : undefined,
  });

  // 8. Extra Detail (10 pts only if target wears an extra detail; 0/0 when none->none; -5 if falsely added)
  if (target.extra === 'none') {
    const omitted = guess.extra === 'none';
    traitScores.push({
      traitKey: 'extra',
      traitLabel: 'Extra Detail',
      expectedLabel: getLabel(EXTRA_DETAILS, target.extra),
      guessLabel: getLabel(EXTRA_DETAILS, guess.extra),
      pointsEarned: omitted ? 0 : -5,
      maxPoints: 0,
      status: omitted ? 'omitted' : 'miss',
      note: omitted ? 'Not worn' : 'Added extra detail',
    });
  } else {
    const extraExact = target.extra === guess.extra;
    traitScores.push({
      traitKey: 'extra',
      traitLabel: 'Extra Detail',
      expectedLabel: getLabel(EXTRA_DETAILS, target.extra),
      guessLabel: getLabel(EXTRA_DETAILS, guess.extra),
      pointsEarned: extraExact ? 10 : 0,
      maxPoints: 10,
      status: extraExact ? 'exact' : 'miss',
    });
  }

  const rawTotal = traitScores.reduce((acc, t) => acc + t.pointsEarned, 0);
  const totalScore = Math.max(0, rawTotal);
  const maxScore = traitScores.reduce((acc, t) => acc + t.maxPoints, 0);
  const percentage =
    maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const activeTraits = traitScores.filter((t) => t.maxPoints > 0);
  const exactCount = activeTraits.filter((t) => t.status === 'exact').length;
  const closeCount = activeTraits.filter((t) => t.status === 'close').length;

  let gradeLabel = 'Keep Practicing';
  if (percentage === 100) gradeLabel = 'Photographic Recall';
  else if (percentage >= 85) gradeLabel = 'Sharp Eyewitness';
  else if (percentage >= 70) gradeLabel = 'Keen Observer';
  else if (percentage >= 50) gradeLabel = 'Good Instincts';

  return {
    totalScore,
    maxScore,
    percentage,
    exactCount,
    closeCount,
    activeTraitCount: activeTraits.length,
    traitScores,
    gradeLabel,
  };
}

export function buildShareText(
  editionNumber: number,
  isDaily: boolean,
  result: EvaluationResult
): string {
  const header = isDaily
    ? `Lineup Daily #${editionNumber} — ${result.totalScore}/${result.maxScore} pts (${result.percentage}%)`
    : `Lineup Daily (Practice) — ${result.totalScore}/${result.maxScore} pts (${result.percentage}%)`;

  const blocks = result.traitScores
    .filter((t) => t.status !== 'omitted')
    .map((t) => (t.status === 'exact' ? '🟩' : t.status === 'close' ? '🟨' : '⬜'))
    .join('');

  return `${header}\n${result.gradeLabel} (${result.exactCount}/${result.activeTraitCount} traits exact)\n${blocks}`;
}
