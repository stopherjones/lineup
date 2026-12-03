import { CLOTHING_COLORS, HAIR_COLORS, getLabel } from './peepCatalog';
import { CharacterCard, PeepConfig } from '../types/peep';

export interface AssignedSpeech {
  text: string;
  spoilsOwnTrait: boolean;
}

type Rng = () => number;

function pick<T>(arr: T[], rng: Rng): T {
  return arr[Math.floor(rng() * arr.length)];
}

function getTraitRemarksForPeep(
  peep: PeepConfig,
  rng: Rng
): AssignedSpeech[] {
  const remarks: AssignedSpeech[] = [];
  const clothColor = getLabel(CLOTHING_COLORS, peep.clothingColor).toLowerCase();
  const hairColor = getLabel(HAIR_COLORS, peep.hairColor).toLowerCase();

  // Hair / Headgear remarks
  if (peep.hairStyle === 'beanie') {
    remarks.push({
      text: pick(
        [
          `Finally chilly enough to break out this ${hairColor} beanie.`,
          'My ears stay warm, even if the wind picks up on the platform.',
          'Put a knit hat on so I would not have to comb my hair today.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  } else if (peep.hairStyle === 'curly_afro') {
    remarks.push({
      text: pick(
        [
          'The morning humidity has big plans for my curls today.',
          'Nothing keeps my hair flat in this weather.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  } else if (peep.hairStyle === 'long_wavy') {
    remarks.push({
      text: pick(
        [
          'Thought about tying my hair back, decided to let it catch the breeze.',
          'My hair gets caught in every coat zipper this time of year.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  }

  if (peep.hairColor === 'cobalt_teal') {
    remarks.push({
      text: 'Just dyed my hair teal on Sunday—still surprises me in shop windows.',
      spoilsOwnTrait: true,
    });
  }

  // Clothing remarks
  switch (peep.clothingStyle) {
    case 'striped_jumper':
      remarks.push({
        text: pick(
          [
            'Half my closet is stripes at this point, and I regret nothing.',
            'Bought this striped jumper for a seaside trip and never took it off.',
          ],
          rng
        ),
        spoilsOwnTrait: true,
      });
      break;
    case 'hoodie':
      remarks.push({
        text: pick(
          [
            `Honestly, I live in this ${clothColor} hoodie from October to April.`,
            'Best feature of a hoodie? No need to carry a bag for keys.',
          ],
          rng
        ),
        spoilsOwnTrait: true,
      });
      break;
    case 'turtleneck':
      remarks.push({
        text: pick(
          [
            'Nothing beats a warm turtleneck when the morning turns crisp.',
            'Turtleneck season is officially my favorite season.',
          ],
          rng
        ),
        spoilsOwnTrait: true,
      });
      break;
    case 'blazer':
      remarks.push({
        text: pick(
          [
            'Came straight from a client pitch—still wearing the tie.',
            'Trying to look twice as organized as I actually feel.',
          ],
          rng
        ),
        spoilsOwnTrait: true,
      });
      break;
    case 'overalls':
      remarks.push({
        text: pick(
          [
            'Painted a bookshelf this morning and kept the overalls on.',
            'Honestly, overalls just have the best pockets.',
          ],
          rng
        ),
        spoilsOwnTrait: true,
      });
      break;
    case 'cardigan':
      remarks.push({
        text: `Picked out my cozy ${clothColor} cardigan for a slow café morning.`,
        spoilsOwnTrait: true,
      });
      break;
    case 'polo':
      remarks.push({
        text: 'Swapped the usual tee for a collared shirt—feeling respectable.',
        spoilsOwnTrait: true,
      });
      break;
    default:
      break;
  }

  // Eyewear remarks
  if (peep.glasses === 'dark_sunglasses') {
    remarks.push({
      text: pick(
        [
          'Strictly wearing sunglasses to hide from Monday morning glare.',
          'Optimistically brought shades even though the forecast said drizzle.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  } else if (peep.glasses === 'monocle') {
    remarks.push({
      text: 'Look, the monocle was an antique-market dare that stuck.',
      spoilsOwnTrait: true,
    });
  } else if (peep.glasses === 'cat_eye') {
    remarks.push({
      text: 'Found these crimson frames at a tiny vintage shop last week.',
      spoilsOwnTrait: true,
    });
  } else if (peep.glasses === 'retro_3d') {
    remarks.push({
      text: pick(
        [
          'Walked right out of the matinee forgetting I still had these 3D glasses on.',
          'Everything looks slightly red on the left and blue on the right today.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  } else if (
    peep.glasses === 'black_round' ||
    peep.glasses === 'tortoise_square' ||
    peep.glasses === 'wire_aviator'
  ) {
    remarks.push({
      text: pick(
        [
          'Wait—let me clean my glasses, the mist fogged them right up.',
          'Swear I read faster whenever I actually remember my specs.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  }

  // Facial hair remarks
  if (peep.facialHair === 'handlebar') {
    remarks.push({
      text: 'Took ten whole minutes waxing this handlebar mustache before leaving.',
      spoilsOwnTrait: true,
    });
  } else if (peep.facialHair === 'full_beard') {
    remarks.push({
      text: 'Someone told me beards keep the wind off your chin. They were right.',
      spoilsOwnTrait: true,
    });
  }

  // Extra details remarks
  if (peep.extra === 'headphones') {
    remarks.push({
      text: pick(
        [
          'Hang on, pausing my podcast—what was that?',
          'Half-listening to an old jazz record while I wait.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  } else if (peep.extra === 'scarf') {
    remarks.push({
      text: 'Wrapped this red scarf twice—definitely the right call today.',
      spoilsOwnTrait: true,
    });
  } else if (peep.extra === 'bowtie') {
    remarks.push({
      text: 'Do you ever need an excuse for a bowtie? I say no.',
      spoilsOwnTrait: true,
    });
  } else if (peep.extra === 'hoop_earrings') {
    remarks.push({
      text: 'Nearly walked out the door without my gold hoops on.',
      spoilsOwnTrait: true,
    });
  } else if (peep.extra === 'backpack') {
    remarks.push({
      text: pick(
        [
          'Packed my whole desk in this backpack—sketchbook, thermos, umbrella, everything.',
          'My backpack weighs half as much as I do, yet I still forgot a pen.',
        ],
        rng
      ),
      spoilsOwnTrait: true,
    });
  }

  return remarks;
}

interface ConversationArc {
  slotsNeeded: number;
  build: (participants: CharacterCard[]) => AssignedSpeech[];
}

function buildPropertyAwarePairs(
  characters: CharacterCard[],
  rng: Rng
): { indices: number[]; lines: AssignedSpeech[] }[] {
  const candidates: { indices: number[]; lines: AssignedSpeech[] }[] = [];

  for (let i = 0; i < characters.length - 1; i++) {
    const a = characters[i];
    const b = characters[i + 1];

    // 1. Lost & Found callback (only when B actually has a findable accessory/hat)
    if (b.peep.extra === 'scarf') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: 'Did someone leave a knit scarf behind on the bench earlier?',
            spoilsOwnTrait: false,
          },
          {
            text: `Look at the red scarf I just rescued from the bench, ${a.name}!`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.extra === 'headphones') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: 'Wait—did someone drop a pair of studio headphones by the gate?',
            spoilsOwnTrait: false,
          },
          {
            text: `Panic over, ${a.name}—I found my headphones right by my bag!`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.hairStyle === 'beanie') {
      const color = getLabel(HAIR_COLORS, b.peep.hairColor).toLowerCase();
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: 'Somebody dropped a warm hat near the ticket machine.',
            spoilsOwnTrait: false,
          },
          {
            text: `Whew—that ${color} beanie is mine, ${a.name}, thanks for spotting it!`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    // 2. Outfit color twin notice
    if (a.peep.clothingColor === b.peep.clothingColor) {
      const color = getLabel(CLOTHING_COLORS, a.peep.clothingColor).toLowerCase();
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Hold on, ${b.name}—did we both pick ${color} without telling each other?`,
            spoilsOwnTrait: true,
          },
          {
            text: `Pure coincidence, ${a.name}, though clearly ${color} is the winning pick.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    // 3. Compliment / Style banter (non-lost-and-found!)
    if (b.peep.clothingStyle === 'blazer' || b.peep.extra === 'bowtie') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Whoa ${b.name}, big presentation today or dressed up on a whim?`,
            spoilsOwnTrait: false,
          },
          {
            text: `Bit of both, ${a.name}—figured I should look sharp before noon.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.glasses === 'dark_sunglasses') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Wait ${b.name}, is it actually sunny enough for sunglasses out here?`,
            spoilsOwnTrait: false,
          },
          {
            text: `If I wear the shades, ${a.name}, the sky eventually has to cooperate.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.clothingStyle === 'striped_jumper') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `I spotted ${b.name} from half a block away right away.`,
            spoilsOwnTrait: false,
          },
          {
            text: `The stripes make me easy to find in a crowd, ${a.name}!`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.clothingStyle === 'overalls') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Are you off to a studio project today, ${b.name}?`,
            spoilsOwnTrait: false,
          },
          {
            text: `Just running errands in my overalls, ${a.name}—maximum pocket space.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.facialHair === 'handlebar') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `I have to ask, ${b.name}—how long does that mustache take in the morning?`,
            spoilsOwnTrait: false,
          },
          {
            text: `Longer than making coffee, ${a.name}, shorter than the train ride.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.glasses === 'retro_3d') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Hold on ${b.name}, are those old-school paper 3D glasses?`,
            spoilsOwnTrait: false,
          },
          {
            text: `Sure are, ${a.name}—one lens red, one lens blue, zero regrets.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }

    if (b.peep.extra === 'backpack') {
      candidates.push({
        indices: [i, i + 1],
        lines: [
          {
            text: `Heading on a weekend trip, ${b.name}? That pack looks ready for anything.`,
            spoilsOwnTrait: false,
          },
          {
            text: `Just a regular Tuesday commute, ${a.name}—my backpack holds too much spare gear.`,
            spoilsOwnTrait: true,
          },
        ],
      });
    }
  }

  // Shuffle order so lost-and-found never dominates over style/banter pairs
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  return candidates;
}

const SLICE_OF_LIFE_CONVERSATIONS: ConversationArc[] = [
  {
    slotsNeeded: 2,
    build: ([a, b]) => [
      {
        text: `Tell me the corner bakery still has almond croissants, ${b.name}.`,
        spoilsOwnTrait: false,
      },
      {
        text: `Hate to break it to you, ${a.name}—I grabbed the very last one.`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 3,
    build: ([a, b, c]) => [
      {
        text: 'Quick help: 6-letter word for "unexpected stroke of luck"?',
        spoilsOwnTrait: false,
      },
      {
        text: `Wait ${a.name}, could it be "chance" for the crossword?`,
        spoilsOwnTrait: false,
      },
      {
        text: `Actually ${b.name}, "chance" fits—now help me with 14-across!`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 2,
    build: ([a, b]) => [
      {
        text: 'Was the 8:15 train late again, or did I read the board wrong?',
        spoilsOwnTrait: false,
      },
      {
        text: `Six minutes behind, ${a.name}—right on schedule for being late.`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 2,
    build: ([a, b]) => [
      {
        text: `I only stepped out for stamps and somehow bought a fern, ${b.name}.`,
        spoilsOwnTrait: false,
      },
      {
        text: `Happens to me every time I walk past the corner florist, ${a.name}.`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 3,
    build: ([a, b, c]) => [
      {
        text: 'Did anyone finish that detective novel everyone was talking about?',
        spoilsOwnTrait: false,
      },
      {
        text: `No spoilers, ${a.name}! I am still halfway through chapter nine.`,
        spoilsOwnTrait: false,
      },
      {
        text: `Lips sealed, ${b.name}—just wait till you meet the baker in chapter ten.`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 2,
    build: ([a, b]) => [
      {
        text: 'The weather app promised sunshine from nine o’clock on.',
        spoilsOwnTrait: false,
      },
      {
        text: `Never trust an app that forgets to look out the window, ${a.name}.`,
        spoilsOwnTrait: false,
      },
    ],
  },
  {
    slotsNeeded: 2,
    build: ([a, b]) => [
      {
        text: `Two oat flat whites, please—Wait, are you in line too, ${b.name}?`,
        spoilsOwnTrait: false,
      },
      {
        text: `Right behind you, ${a.name}—save me a seat by the window.`,
        spoilsOwnTrait: false,
      },
    ],
  },
];

const WITTY_STANDALONE_REMARKS: string[] = [
  'I alphabetized my spice rack on Sunday and still feel unstoppable.',
  'Honestly, Tuesdays deserve way better PR.',
  'Left my umbrella at home, which basically guarantees a downpour.',
  'My cat stared at the corner for ten minutes and now I am moving.',
  'I only came out for postcards and somehow have three tote bags.',
  'Still thinking about the time I waved back at someone waving behind me.',
  'Nothing wakes you up faster than realizing you locked your keys inside.',
  'Trying to remember if I turned the kettle off or just thought about tea.',
  'I have a five-minute window before my coffee optimism wears off.',
  'Someone just told me it is almost Friday and I believed them for a second.',
  'My houseplant is thriving out of pure stubbornness.',
  'I bring a paperback everywhere just to look thoughtful on trains.',
  'Just heard two pigeons arguing over a crust—compelling drama.',
  'Every shortcut I take adds twelve scenic minutes to my walk.',
  'I swear the crosswalk button is purely decorative.',
  'Remind me to buy basil, or I will be eating plain pasta again.',
];

export function getSingleCharacterSpeech(peep: PeepConfig, rng: Rng): string {
  const remarks = getTraitRemarksForPeep(peep, rng);
  if (remarks.length > 0 && rng() < 0.7) {
    return pick(remarks, rng).text;
  }
  return pick(WITTY_STANDALONE_REMARKS, rng);
}

export function assignLineupDialogue(
  characters: CharacterCard[],
  rng: Rng
): Map<number, AssignedSpeech> {
  const result = new Map<number, AssignedSpeech>();
  let usedArc: ConversationArc | null = null;

  const propertyPairs = buildPropertyAwarePairs(characters, rng);
  const modeRoll = rng();

  if (propertyPairs.length > 0 && modeRoll < 0.5) {
    const chosenPair = propertyPairs[0];
    chosenPair.indices.forEach((charIdx, lineIdx) => {
      result.set(charIdx, chosenPair.lines[lineIdx]);
    });
  } else {
    const availableArcs = SLICE_OF_LIFE_CONVERSATIONS.filter(
      (c) => c.slotsNeeded <= characters.length
    );
    if (availableArcs.length > 0) {
      const arc = pick(availableArcs, rng);
      usedArc = arc;
      const maxStart = characters.length - arc.slotsNeeded;
      const startIdx = Math.floor(rng() * (maxStart + 1));
      const participants = characters.slice(
        startIdx,
        startIdx + arc.slotsNeeded
      );
      const lines = arc.build(participants);
      lines.forEach((line, offset) => {
        result.set(startIdx + offset, line);
      });
    }
  }

  // On larger casts (5–7 characters), add a second distinct adjacent conversation if room allows
  const remainingAdjacentStart = characters.findIndex(
    (_, idx) =>
      idx < characters.length - 1 && !result.has(idx) && !result.has(idx + 1)
  );
  if (
    characters.length >= 5 &&
    remainingAdjacentStart !== -1 &&
    rng() < 0.65
  ) {
    const twoPersonArcs = SLICE_OF_LIFE_CONVERSATIONS.filter(
      (c) => c.slotsNeeded === 2 && c !== usedArc
    );
    if (twoPersonArcs.length > 0) {
      const arc = pick(twoPersonArcs, rng);
      const lines = arc.build([
        characters[remainingAdjacentStart],
        characters[remainingAdjacentStart + 1],
      ]);
      result.set(remainingAdjacentStart, lines[0]);
      result.set(remainingAdjacentStart + 1, lines[1]);
    }
  }

  // Shuffle standalone witty remarks so each remaining character gets a unique line
  const shuffledWitty = [...WITTY_STANDALONE_REMARKS];
  for (let i = shuffledWitty.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffledWitty[i], shuffledWitty[j]] = [shuffledWitty[j], shuffledWitty[i]];
  }
  let wittyIdx = 0;

  // Guarantee EVERY character in the lineup says something
  characters.forEach((char, idx) => {
    if (result.has(idx)) return;

    const remarks = getTraitRemarksForPeep(char.peep, rng);
    if (remarks.length > 0 && rng() < 0.6) {
      result.set(idx, pick(remarks, rng));
    } else {
      const wittyLine =
        shuffledWitty[wittyIdx % shuffledWitty.length];
      wittyIdx++;
      result.set(idx, {
        text: wittyLine,
        spoilsOwnTrait: false,
      });
    }
  });

  return result;
}
