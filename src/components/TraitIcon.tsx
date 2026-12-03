import React from 'react';
import {
  CLOTHING_COLORS,
  HAIR_COLORS,
} from '../data/peepCatalog';
import {
  ClothingColorId,
  ClothingStyleId,
  ExtraDetailId,
  FacialHairId,
  GlassesStyleId,
  HairColorId,
  HairStyleId,
} from '../types/peep';

const INK = '#18181B';

function findColor(
  list: { id: string; hex: string; shadowHex?: string }[],
  id: string
) {
  return list.find((c) => c.id === id) ?? list[0];
}

interface HairIconProps {
  styleId: HairStyleId;
  colorId: HairColorId;
}

export const HairTraitIcon: React.FC<HairIconProps> = ({
  styleId,
  colorId,
}) => {
  const hairHex = findColor(HAIR_COLORS, colorId).hex;

  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle neutral head outline for hair context */}
      <circle
        cx="24"
        cy="27"
        r="11"
        fill="#F4F1EA"
        stroke="#A1A1AA"
        strokeWidth="1.5"
      />
      {styleId === 'short_crop' && (
        <path
          d="M 12 24 C 12 14 17 10 24 10 C 31 10 36 14 36 24 C 33 19 29 17 24 18 C 19 17 15 19 12 24 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {styleId === 'curly_afro' && (
        <path
          d="M 9 29 C 6 24 8 16 13 14 C 14 8 20 5 24 7 C 28 5 34 8 35 14 C 40 16 42 24 39 29 C 36 23 31 20 24 20 C 17 20 12 23 9 29 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {styleId === 'long_wavy' && (
        <g>
          <path
            d="M 12 18 C 8 24 7 35 10 42 L 16 42 L 15 24 Z"
            fill={hairHex}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 36 18 C 40 24 41 35 38 42 L 32 42 L 33 24 Z"
            fill={hairHex}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 12 24 C 12 14 17 10 24 10 C 31 10 36 14 36 24 C 33 18 29 16 24 18 C 19 16 15 18 12 24 Z"
            fill={hairHex}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}
      {styleId === 'beanie' && (
        <g>
          <circle
            cx="24"
            cy="7"
            r="3"
            fill={hairHex}
            stroke={INK}
            strokeWidth="1.8"
          />
          <path
            d="M 12 21 C 12 12 17 8 24 8 C 31 8 36 12 36 21 Z"
            fill={hairHex}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="11"
            y="18"
            width="26"
            height="6"
            rx="2.5"
            fill={hairHex}
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M 17 18.5 L 17 23.5 M 24 18.5 L 24 23.5 M 31 18.5 L 31 23.5"
            stroke={INK}
            strokeWidth="1.4"
          />
        </g>
      )}
    </svg>
  );
};

export const GlassesTraitIcon: React.FC<{ styleId: GlassesStyleId }> = ({
  styleId,
}) => {
  return (
    <svg
      viewBox="0 0 48 32"
      className="h-7 w-10 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {styleId === 'none' && (
        <g>
          <circle cx="15" cy="16" r="2.2" fill={INK} />
          <circle cx="33" cy="16" r="2.2" fill={INK} />
          <path
            d="M 10 11 Q 15 8 20 11 M 28 11 Q 33 8 38 11"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}
      {styleId === 'black_round' && (
        <g stroke={INK} strokeWidth="2.4" strokeLinecap="round">
          <circle cx="14" cy="16" r="7" fill="#FFFFFF" fillOpacity="0.6" />
          <circle cx="34" cy="16" r="7" fill="#FFFFFF" fillOpacity="0.6" />
          <path d="M 21 16 Q 24 13 27 16" />
          <line x1="3" y1="15" x2="7" y2="16" strokeWidth="2" />
          <line x1="41" y1="16" x2="45" y2="15" strokeWidth="2" />
        </g>
      )}
      {styleId === 'tortoise_square' && (
        <g stroke="#7C3F1D" strokeWidth="2.5" strokeLinejoin="round">
          <rect
            x="6"
            y="9"
            width="15"
            height="13"
            rx="3"
            fill="#FFFFFF"
            fillOpacity="0.5"
          />
          <rect
            x="27"
            y="9"
            width="15"
            height="13"
            rx="3"
            fill="#FFFFFF"
            fillOpacity="0.5"
          />
          <line x1="21" y1="15" x2="27" y2="15" />
        </g>
      )}
      {styleId === 'wire_aviator' && (
        <g stroke="#52525B" strokeWidth="1.7" strokeLinejoin="round">
          <line x1="16" y1="10" x2="32" y2="10" />
          <path d="M 21 15 Q 24 13 27 15" />
          <path
            d="M 6 12 C 6 10 21 10 21 15 C 21 21 17 24 12 24 C 8 24 6 19 6 12 Z"
            fill="#93C5FD"
            fillOpacity="0.28"
          />
          <path
            d="M 42 12 C 42 10 27 10 27 15 C 27 21 31 24 36 24 C 40 24 42 19 42 12 Z"
            fill="#93C5FD"
            fillOpacity="0.28"
          />
        </g>
      )}
      {styleId === 'dark_sunglasses' && (
        <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
          <path
            d="M 5 11 L 21 11 L 20 21 C 19 23 8 23 7 21 Z"
            fill="#18181B"
          />
          <path
            d="M 27 11 L 43 11 L 41 21 C 40 23 29 23 28 21 Z"
            fill="#18181B"
          />
          <line x1="21" y1="13" x2="27" y2="13" strokeWidth="2.4" />
          <line
            x1="10"
            y1="14"
            x2="13"
            y2="19"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            opacity="0.65"
            strokeLinecap="round"
          />
          <line
            x1="32"
            y1="14"
            x2="35"
            y2="19"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            opacity="0.65"
            strokeLinecap="round"
          />
        </g>
      )}
      {styleId === 'cat_eye' && (
        <g stroke="#9F1239" strokeWidth="2.3" strokeLinejoin="round">
          <path
            d="M 4 9 L 21 14 C 21 21 16 23 12 22 C 7 21 5 16 4 9 Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <path
            d="M 44 9 L 27 14 C 27 21 32 23 36 22 C 41 21 43 16 44 9 Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <path d="M 21 15 Q 24 13 27 15" />
        </g>
      )}
      {styleId === 'monocle' && (
        <g>
          <circle cx="14" cy="15" r="2.1" fill={INK} />
          <circle
            cx="33"
            cy="15"
            r="7.5"
            fill="#FEF08A"
            fillOpacity="0.28"
            stroke="#CA8A04"
            strokeWidth="2.3"
          />
          <path
            d="M 40 19 Q 42 25 40 30"
            stroke="#CA8A04"
            strokeWidth="1.4"
            strokeDasharray="2 2"
            strokeLinecap="round"
          />
        </g>
      )}
      {styleId === 'retro_3d' && (
        <g strokeLinejoin="round">
          <path
            d="M 3 12 L 7 8 L 41 8 L 45 12 L 43 15 L 42 23 L 28 23 L 24 19 L 20 23 L 6 23 L 5 15 Z"
            fill="#F8FAFC"
            stroke={INK}
            strokeWidth="1.8"
          />
          <rect
            x="8"
            y="11"
            width="12"
            height="9"
            rx="1"
            fill="#EF4444"
            fillOpacity="0.72"
            stroke={INK}
            strokeWidth="1.4"
          />
          <rect
            x="28"
            y="11"
            width="12"
            height="9"
            rx="1"
            fill="#2563EB"
            fillOpacity="0.72"
            stroke={INK}
            strokeWidth="1.4"
          />
        </g>
      )}
    </svg>
  );
};

interface FacialHairIconProps {
  styleId: FacialHairId;
  colorId: HairColorId;
}

export const FacialHairTraitIcon: React.FC<FacialHairIconProps> = ({
  styleId,
  colorId,
}) => {
  const hairHex = findColor(HAIR_COLORS, colorId).hex;

  return (
    <svg
      viewBox="0 0 48 40"
      className="h-8 w-9 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 11 10 C 11 26 16 33 24 33 C 32 33 37 26 37 10"
        fill="#F4F1EA"
        stroke="#A1A1AA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {styleId === 'none' && (
        <path
          d="M 19 20 Q 24 22 29 20"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {styleId === 'handlebar' && (
        <path
          d="M 10 19 C 11 24 18 22 24 20 C 30 22 37 24 38 19 C 36 22 31 19 24 18 C 17 19 12 22 10 19 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {styleId === 'goatee' && (
        <path
          d="M 17 22 C 17 30 20 35 24 35 C 28 35 31 30 31 22 C 28 20 20 20 17 22 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {styleId === 'full_beard' && (
        <path
          d="M 10 14 C 10 29 16 36 24 36 C 32 36 38 29 38 14 C 35 19 32 21 28 22 C 25 20 23 20 20 22 C 16 21 13 19 10 14 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

interface ClothingIconProps {
  styleId: ClothingStyleId;
  colorId: ClothingColorId;
}

export const ClothingTraitIcon: React.FC<ClothingIconProps> = ({
  styleId,
  colorId,
}) => {
  const cloth = findColor(CLOTHING_COLORS, colorId);
  const clothHex = cloth.hex;
  const clothShadow = cloth.shadowHex ?? '#1F2937';
  const stripeHex = colorId === 'cream' ? '#23395D' : '#F8F5EC';

  return (
    <svg
      viewBox="0 0 48 44"
      className="h-9 w-9 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {/* Base torso silhouette */}
      <path
        d="M 7 40 L 9 20 C 10 14 15 11 19 10 L 29 10 C 33 11 38 14 39 20 L 41 40 Z"
        fill={
          styleId === 'blazer' ||
          styleId === 'overalls' ||
          styleId === 'cardigan'
            ? '#F9F8F4'
            : clothHex
        }
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {styleId === 'striped_jumper' && (
        <g>
          <line x1="9" y1="19" x2="39" y2="19" stroke={stripeHex} strokeWidth="3.2" />
          <line x1="8" y1="26" x2="40" y2="26" stroke={stripeHex} strokeWidth="3.2" />
          <line x1="8" y1="33" x2="40" y2="33" stroke={stripeHex} strokeWidth="3.2" />
          <path
            d="M 7 40 L 9 20 C 10 14 15 11 19 10 L 29 10 C 33 11 38 14 39 20 L 41 40 Z"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {styleId === 'hoodie' && (
        <g>
          <path
            d="M 15 11 C 18 17 30 17 33 11"
            fill={clothShadow}
            stroke={INK}
            strokeWidth="1.8"
          />
          <line x1="21" y1="16" x2="20" y2="25" stroke="#F8F5EC" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="16" x2="28" y2="25" stroke="#F8F5EC" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M 15 30 L 33 30 L 35 40 L 13 40 Z"
            fill={clothShadow}
            stroke={INK}
            strokeWidth="1.6"
          />
        </g>
      )}

      {styleId === 'turtleneck' && (
        <rect
          x="18"
          y="4"
          width="12"
          height="9"
          rx="2"
          fill={clothHex}
          stroke={INK}
          strokeWidth="2"
        />
      )}

      {styleId === 'polo' && (
        <g>
          <rect
            x="22"
            y="12"
            width="4"
            height="13"
            fill={clothShadow}
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M 16 10 L 21 17 L 24 13 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M 32 10 L 27 17 L 24 13 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </g>
      )}

      {styleId === 'blazer' && (
        <g>
          <path
            d="M 22.5 12 L 25.5 12 L 26.5 31 L 24 34 L 21.5 31 Z"
            fill={clothShadow}
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M 7 40 L 9 20 C 10 14 15 11 19 10 L 23 30 L 23 40 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 41 40 L 39 20 C 38 14 33 11 29 10 L 25 30 L 25 40 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      )}

      {styleId === 'overalls' && (
        <g>
          <path
            d="M 15 10 L 19 10 L 19 20 L 29 20 L 29 10 L 33 10 L 34 40 L 14 40 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="19"
            y="24"
            width="10"
            height="7"
            rx="1.5"
            fill={clothShadow}
            stroke={INK}
            strokeWidth="1.4"
          />
          <circle cx="17" cy="21" r="1.7" fill="#E9B949" stroke={INK} strokeWidth="1" />
          <circle cx="31" cy="21" r="1.7" fill="#E9B949" stroke={INK} strokeWidth="1" />
        </g>
      )}

      {styleId === 'cardigan' && (
        <g>
          <path
            d="M 7 40 L 9 20 C 10 14 15 11 19 10 L 23 23 L 23 40 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 41 40 L 39 20 C 38 14 33 11 29 10 L 25 23 L 25 40 Z"
            fill={clothHex}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="27" r="1.4" fill={INK} />
          <circle cx="24" cy="33" r="1.4" fill={INK} />
        </g>
      )}

      {styleId === 'crewneck_tee' && (
        <path
          d="M 18 10 C 20 15 28 15 30 10"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const ExtraTraitIcon: React.FC<{ styleId: ExtraDetailId }> = ({
  styleId,
}) => {
  return (
    <svg
      viewBox="0 0 48 40"
      className="h-8 w-9 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {styleId === 'none' && (
        <circle
          cx="24"
          cy="20"
          r="9"
          stroke="#A1A1AA"
          strokeWidth="1.8"
          strokeDasharray="3 3"
        />
      )}
      {styleId === 'scarf' && (
        <g>
          <path
            d="M 24 19 L 33 20 L 35 35 L 26 36 Z"
            fill="#D9534F"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 11 13 C 18 16 30 16 37 13 L 39 21 C 30 24 18 24 9 21 Z"
            fill="#E06662"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}
      {styleId === 'headphones' && (
        <g>
          <path
            d="M 11 23 C 11 10 17 7 24 7 C 31 7 37 10 37 23"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect
            x="8"
            y="19"
            width="6"
            height="12"
            rx="3"
            fill="#27272A"
            stroke={INK}
            strokeWidth="1.8"
          />
          <rect
            x="34"
            y="19"
            width="6"
            height="12"
            rx="3"
            fill="#27272A"
            stroke={INK}
            strokeWidth="1.8"
          />
        </g>
      )}
      {styleId === 'hoop_earrings' && (
        <g>
          <circle
            cx="15"
            cy="20"
            r="6.5"
            stroke={INK}
            strokeWidth="3.5"
          />
          <circle
            cx="15"
            cy="20"
            r="6.5"
            stroke="#FACC15"
            strokeWidth="1.8"
          />
          <circle
            cx="33"
            cy="20"
            r="6.5"
            stroke={INK}
            strokeWidth="3.5"
          />
          <circle
            cx="33"
            cy="20"
            r="6.5"
            stroke="#FACC15"
            strokeWidth="1.8"
          />
        </g>
      )}
      {styleId === 'bowtie' && (
        <g fill="#C0392B" stroke={INK} strokeWidth="2" strokeLinejoin="round">
          <path d="M 24 20 L 10 12 L 10 28 Z" />
          <path d="M 24 20 L 38 12 L 38 28 Z" />
          <circle cx="24" cy="20" r="3.5" fill="#962A1F" />
        </g>
      )}
      {styleId === 'backpack' && (
        <g strokeLinejoin="round">
          {/* Top loop */}
          <path
            d="M 20 8 C 20 4 28 4 28 8"
            stroke={INK}
            strokeWidth="2"
          />
          {/* Pack body */}
          <rect
            x="13"
            y="8"
            width="22"
            height="26"
            rx="5"
            fill="#C26A3D"
            stroke={INK}
            strokeWidth="2"
          />
          {/* Front pocket */}
          <rect
            x="16"
            y="20"
            width="16"
            height="10"
            rx="2.5"
            fill="#A3522B"
            stroke={INK}
            strokeWidth="1.6"
          />
          <line x1="16" y1="23" x2="32" y2="23" stroke="#E9B949" strokeWidth="1.6" />
        </g>
      )}
    </svg>
  );
};
