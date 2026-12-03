import React, { useId } from 'react';
import {
  CLOTHING_COLORS,
  HAIR_COLORS,
  SKIN_TONES,
} from '../data/peepCatalog';
import { PeepConfig } from '../types/peep';

interface PeepPortraitProps {
  peep: PeepConfig;
  backdropHex?: string;
  className?: string;
}

const INK = '#18181B';
const SW = 3.2;

function getColor(
  list: { id: string; hex: string; shadowHex?: string }[],
  id: string
) {
  return list.find((item) => item.id === id) ?? list[0];
}

export const PeepPortrait: React.FC<PeepPortraitProps> = ({
  peep,
  backdropHex = '#F3F1EC',
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const torsoClipId = `torso-clip-${uid}`;

  const skin = getColor(SKIN_TONES, peep.skinTone);
  const hair = getColor(HAIR_COLORS, peep.hairColor);
  const cloth = getColor(CLOTHING_COLORS, peep.clothingColor);

  const skinHex = skin.hex;
  const skinShadow = skin.shadowHex ?? '#C99066';
  const hairHex = hair.hex;
  const clothHex = cloth.hex;
  const clothShadow = cloth.shadowHex ?? '#1F2937';

  // Contrast stripe color for striped jumper
  const stripeHex = peep.clothingColor === 'cream' ? '#23395D' : '#F8F5EC';

  const torsoPath =
    'M 54 345 L 58 262 C 60 232 92 214 134 206 L 186 206 C 228 214 260 232 262 262 L 266 345 Z';

  return (
    <svg
      viewBox="0 0 320 340"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated character portrait"
    >
      <defs>
        <clipPath id={torsoClipId}>
          <path d={torsoPath} />
        </clipPath>
      </defs>

      {/* Subtle portrait backdrop */}
      <rect width="320" height="340" rx="18" fill={backdropHex} />

      {/* 1. BACK HAIR LAYER */}
      {peep.hairStyle === 'curly_afro' && (
        <path
          d="M 80 156 C 64 138 72 104 94 94 C 98 66 126 52 150 58 C 166 44 196 48 206 66 C 232 68 248 94 238 118 C 254 136 244 166 220 172 L 100 172 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.hairStyle === 'long_wavy' && (
        <path
          d="M 102 106 C 84 132 74 176 82 224 C 86 242 96 254 106 258 L 214 258 C 224 254 234 242 238 224 C 246 176 236 132 218 106 C 204 72 116 72 102 106 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {/* Backpack peeking behind shoulders */}
      {peep.extra === 'backpack' && (
        <g>
          <path
            d="M 48 256 C 46 218 68 202 96 204 L 96 310 L 52 310 Z"
            fill="#C26A3D"
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <path
            d="M 272 256 C 274 218 252 202 224 204 L 224 310 L 268 310 Z"
            fill="#C26A3D"
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* 2. BODY & CLOTHING */}
      <g>
        <path
          d={torsoPath}
          fill={
            peep.clothingStyle === 'blazer' ||
            peep.clothingStyle === 'overalls' ||
            peep.clothingStyle === 'cardigan'
              ? '#F9F8F4'
              : clothHex
          }
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />

        <g clipPath={`url(#${torsoClipId})`}>
          {peep.clothingStyle === 'striped_jumper' && (
            <g>
              {[224, 246, 268, 290, 312, 334].map((y) => (
                <rect
                  key={y}
                  x="48"
                  y={y}
                  width="224"
                  height="11"
                  fill={stripeHex}
                  stroke={INK}
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )}

          {peep.clothingStyle === 'crewneck_tee' && (
            <g>
              <path
                d="M 90 245 L 94 345"
                stroke={INK}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 230 245 L 226 345"
                stroke={INK}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 130 206 C 142 226 178 226 190 206"
                fill="none"
                stroke={INK}
                strokeWidth={SW}
              />
            </g>
          )}

          {peep.clothingStyle === 'hoodie' && (
            <g>
              <path
                d="M 112 296 L 208 296 L 218 345 L 102 345 Z"
                fill={clothShadow}
                stroke={INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M 112 212 C 122 246 198 246 208 212 C 194 202 126 202 112 212 Z"
                fill={clothShadow}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <path
                d="M 146 232 L 143 272"
                stroke="#F8F5EC"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 174 232 L 177 272"
                stroke="#F8F5EC"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 146 232 L 143 272"
                stroke={INK}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M 174 232 L 177 272"
                stroke={INK}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>
          )}

          {peep.clothingStyle === 'polo' && (
            <g>
              <rect
                x="151"
                y="214"
                width="18"
                height="58"
                fill={clothShadow}
                stroke={INK}
                strokeWidth="2.2"
              />
              <circle cx="160" cy="236" r="2.6" fill="#F8F5EC" stroke={INK} strokeWidth="1.4" />
              <circle cx="160" cy="254" r="2.6" fill="#F8F5EC" stroke={INK} strokeWidth="1.4" />
              <path
                d="M 124 206 L 144 234 L 160 218 L 136 202 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M 196 206 L 176 234 L 160 218 L 184 202 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
            </g>
          )}

          {peep.clothingStyle === 'blazer' && (
            <g>
              <path
                d="M 155 216 L 165 216 L 170 296 L 160 310 L 150 296 Z"
                fill={clothShadow}
                stroke={INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M 52 204 L 134 204 L 154 294 L 154 346 L 52 346 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <path
                d="M 268 204 L 186 204 L 166 294 L 166 346 L 268 346 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <path
                d="M 134 204 L 118 242 L 138 246 L 154 294"
                fill="none"
                stroke={INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M 186 204 L 202 242 L 182 246 L 166 294"
                fill="none"
                stroke={INK}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          )}

          {peep.clothingStyle === 'overalls' && (
            <g>
              <path
                d="M 106 204 L 128 204 L 128 256 L 192 256 L 192 204 L 214 204 L 218 346 L 102 346 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <path
                d="M 140 272 L 180 272 L 180 302 C 180 310 140 310 140 302 Z"
                fill={clothShadow}
                stroke={INK}
                strokeWidth="2.2"
              />
              <circle cx="118" cy="260" r="4.5" fill="#E9B949" stroke={INK} strokeWidth="2" />
              <circle cx="202" cy="260" r="4.5" fill="#E9B949" stroke={INK} strokeWidth="2" />
            </g>
          )}

          {peep.clothingStyle === 'cardigan' && (
            <g>
              <path
                d="M 52 204 L 136 204 L 155 264 L 155 346 L 52 346 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <path
                d="M 268 204 L 184 204 L 165 264 L 165 346 L 268 346 Z"
                fill={clothHex}
                stroke={INK}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              <rect
                x="154"
                y="262"
                width="12"
                height="84"
                fill={clothShadow}
                stroke={INK}
                strokeWidth="2.2"
              />
              {[276, 298, 320].map((y) => (
                <circle
                  key={y}
                  cx="160"
                  cy={y}
                  r="3"
                  fill="#F8F5EC"
                  stroke={INK}
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )}
          {/* Backpack front straps clipped cleanly to torso */}
          {peep.extra === 'backpack' && (
            <g>
              <path
                d="M 90 210 L 112 206 C 115 248 112 296 98 345 L 74 345 C 86 296 92 250 90 210 Z"
                fill="#A3522B"
                stroke={INK}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M 230 210 L 208 206 C 205 248 208 296 222 345 L 246 345 C 234 296 228 250 230 210 Z"
                fill="#A3522B"
                stroke={INK}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Strap buckles & chest clip */}
              <rect x="82" y="286" width="22" height="10" rx="2.5" fill="#E9B949" stroke={INK} strokeWidth="2" />
              <rect x="216" y="286" width="22" height="10" rx="2.5" fill="#E9B949" stroke={INK} strokeWidth="2" />
            </g>
          )}
        </g>

        <path
          d={torsoPath}
          fill="none"
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      </g>

      {/* 3. NECK */}
      <path
        d="M 139 178 L 139 216 C 148 225 172 225 181 216 L 181 178 Z"
        fill={skinHex}
        stroke={INK}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path
        d="M 141 186 Q 160 202 179 186 L 179 194 Q 160 210 141 194 Z"
        fill={skinShadow}
        opacity="0.7"
      />

      {peep.clothingStyle === 'turtleneck' && (
        <path
          d="M 131 190 C 148 195 172 195 189 190 L 193 220 C 174 228 146 228 127 220 Z"
          fill={clothHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.extra === 'scarf' && (
        <g>
          <path
            d="M 164 210 L 192 212 L 198 286 L 168 292 Z"
            fill="#D9534F"
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <path
            d="M 122 196 C 144 206 176 206 198 196 L 204 224 C 178 236 142 236 116 224 Z"
            fill="#E06662"
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <path
            d="M 140 206 L 138 228 M 162 208 L 162 230 M 184 206 L 186 228"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {peep.extra === 'bowtie' && (
        <g fill="#C0392B" stroke={INK} strokeWidth="2.6" strokeLinejoin="round">
          <path d="M 160 218 L 132 204 L 132 232 Z" />
          <path d="M 160 218 L 188 204 L 188 232 Z" />
          <circle cx="160" cy="218" r="6" fill="#962A1F" />
        </g>
      )}

      {/* 4. EARS & HOOP EARRINGS */}
      <g>
        <path
          d="M 110 128 C 96 126 94 148 106 152 C 110 153 113 150 113 148"
          fill={skinHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinecap="round"
        />
        <path
          d="M 103 137 C 106 138 107 142 105 144"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M 210 128 C 224 126 226 148 214 152 C 210 153 207 150 207 148"
          fill={skinHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinecap="round"
        />
        <path
          d="M 217 137 C 214 138 213 142 215 144"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {peep.extra === 'hoop_earrings' && (
          <g fill="none">
            <circle cx="102" cy="158" r="8" stroke={INK} strokeWidth="5.5" />
            <circle cx="102" cy="158" r="8" stroke="#FACC15" strokeWidth="2.8" />
            <circle cx="218" cy="158" r="8" stroke={INK} strokeWidth="5.5" />
            <circle cx="218" cy="158" r="8" stroke="#FACC15" strokeWidth="2.8" />
          </g>
        )}
      </g>

      {/* 5. HEAD */}
      <path
        d="M 110 124 C 110 82 130 68 160 68 C 190 68 210 82 210 124 C 210 168 190 194 160 194 C 130 194 110 168 110 124 Z"
        fill={skinHex}
        stroke={INK}
        strokeWidth={SW}
        strokeLinejoin="round"
      />

      {/* 6. FACIAL HAIR */}
      {peep.facialHair === 'full_beard' && (
        <path
          d="M 111 134 C 110 176 130 202 160 202 C 190 202 210 176 209 134 C 204 146 196 154 184 156 C 175 152 145 152 136 156 C 124 154 116 146 111 134 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.facialHair === 'goatee' && (
        <path
          d="M 142 164 C 142 184 148 197 160 197 C 172 197 178 184 178 164 C 172 160 148 160 142 164 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}

      {/* 7. CALM NEUTRAL EXPRESSION */}
      <g>
        <g stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M 130 115 Q 140 110 149 115" />
          <path d="M 171 115 Q 180 110 190 115" />
        </g>
        <circle cx="140" cy="128" r="4.2" fill={INK} />
        <circle cx="180" cy="128" r="4.2" fill={INK} />
        <path
          d="M 160 126 C 165 136 168 143 163 146 C 160 148 156 147 154 145"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 149 164 Q 160 166 171 164"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>

      {/* Handlebar */}
      {peep.facialHair === 'handlebar' && (
        <path
          d="M 131 153 C 132 162 146 160 160 155 C 174 160 188 162 189 153 C 186 158 176 153 160 150 C 144 153 134 158 131 153 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}

      {/* 8. EYEWEAR / GLASSES */}
      {peep.glasses === 'black_round' && (
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <line x1="110" y1="126" x2="124" y2="128" strokeWidth="3" />
          <line x1="196" y1="128" x2="210" y2="126" strokeWidth="3" />
          <path d="M 154 128 Q 160 124 166 128" />
          <circle cx="139" cy="128" r="15" fill="#FFFFFF" fillOpacity="0.18" />
          <circle cx="181" cy="128" r="15" fill="#FFFFFF" fillOpacity="0.18" />
        </g>
      )}

      {peep.glasses === 'tortoise_square' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="110" y1="125" x2="122" y2="127" stroke="#6B3A1E" strokeWidth="3.5" />
          <line x1="198" y1="127" x2="210" y2="125" stroke="#6B3A1E" strokeWidth="3.5" />
          <path d="M 154 126 L 166 126" stroke="#6B3A1E" strokeWidth="4" />
          <rect
            x="122"
            y="116"
            width="32"
            height="24"
            rx="6"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#7C3F1D"
            strokeWidth="4.2"
          />
          <rect
            x="166"
            y="116"
            width="32"
            height="24"
            rx="6"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#7C3F1D"
            strokeWidth="4.2"
          />
        </g>
      )}

      {peep.glasses === 'wire_aviator' && (
        <g stroke="#52525B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="110" y1="125" x2="123" y2="126" />
          <line x1="197" y1="126" x2="210" y2="125" />
          <line x1="146" y1="117" x2="174" y2="117" />
          <path d="M 154 124 Q 160 121 166 124" />
          <path
            d="M 123 120 C 123 116 153 116 154 124 C 154 136 146 143 136 142 C 127 141 123 133 123 120 Z"
            fill="#93C5FD"
            fillOpacity="0.18"
          />
          <path
            d="M 197 120 C 197 116 167 116 166 124 C 166 136 174 143 184 142 C 193 141 197 133 197 120 Z"
            fill="#93C5FD"
            fillOpacity="0.18"
          />
        </g>
      )}

      {peep.glasses === 'dark_sunglasses' && (
        <g stroke={INK} strokeWidth="3.2" strokeLinejoin="round">
          <line x1="110" y1="124" x2="122" y2="125" />
          <line x1="198" y1="125" x2="210" y2="124" />
          <path d="M 153 123 L 167 123" strokeWidth="4" />
          <path d="M 121 118 L 154 118 L 151 138 C 149 142 126 142 124 137 Z" fill="#18181B" />
          <path d="M 166 118 L 199 118 L 196 137 C 194 142 171 142 169 138 Z" fill="#18181B" />
          <line x1="129" y1="123" x2="136" y2="134" stroke="#FFFFFF" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
          <line x1="174" y1="123" x2="181" y2="134" stroke="#FFFFFF" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        </g>
      )}

      {peep.glasses === 'cat_eye' && (
        <g stroke="#9F1239" strokeWidth="3.6" strokeLinejoin="round">
          <line x1="110" y1="125" x2="122" y2="123" strokeWidth="2.8" />
          <line x1="198" y1="123" x2="210" y2="125" strokeWidth="2.8" />
          <path d="M 154 126 Q 160 123 166 126" />
          <path
            d="M 118 114 L 153 121 C 154 134 145 140 135 138 C 125 137 120 128 118 114 Z"
            fill="#FFFFFF"
            fillOpacity="0.2"
          />
          <path
            d="M 202 114 L 167 121 C 166 134 175 140 185 138 C 195 137 200 128 202 114 Z"
            fill="#FFFFFF"
            fillOpacity="0.2"
          />
        </g>
      )}

      {peep.glasses === 'monocle' && (
        <g>
          <circle
            cx="180"
            cy="128"
            r="15"
            fill="#FEF08A"
            fillOpacity="0.18"
            stroke="#CA8A04"
            strokeWidth="3.5"
          />
          <path
            d="M 194 134 Q 202 162 198 192"
            stroke="#CA8A04"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
        </g>
      )}

      {peep.glasses === 'retro_3d' && (
        <g strokeLinejoin="round">
          {/* Paper 3D frame */}
          <path
            d="M 110 124 L 118 115 L 202 115 L 210 124 L 204 128 L 201 141 L 168 141 L 160 132 L 152 141 L 119 141 L 116 128 Z"
            fill="#F8FAFC"
            stroke={INK}
            strokeWidth="2.8"
          />
          {/* Left red lens */}
          <rect
            x="123"
            y="119"
            width="28"
            height="18"
            rx="2"
            fill="#EF4444"
            fillOpacity="0.68"
            stroke={INK}
            strokeWidth="2"
          />
          {/* Right blue lens */}
          <rect
            x="169"
            y="119"
            width="28"
            height="18"
            rx="2"
            fill="#2563EB"
            fillOpacity="0.68"
            stroke={INK}
            strokeWidth="2"
          />
        </g>
      )}

      {/* 9. FRONT HAIR / HEADGEAR */}
      {peep.hairStyle === 'short_crop' && (
        <path
          d="M 108 116 C 106 80 128 60 160 60 C 192 60 214 80 212 116 C 204 98 192 92 178 90 C 162 94 138 92 124 96 C 116 99 111 108 108 116 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.hairStyle === 'curly_afro' && (
        <path
          d="M 106 116 C 114 96 128 92 140 96 C 152 86 168 86 180 96 C 192 92 206 96 214 116 C 216 90 196 66 160 66 C 124 66 104 90 106 116 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.hairStyle === 'long_wavy' && (
        <path
          d="M 108 122 C 108 80 130 62 160 62 C 190 62 212 80 212 122 C 202 96 182 84 160 88 C 138 84 118 96 108 122 Z"
          fill={hairHex}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {peep.hairStyle === 'beanie' && (
        <g>
          <circle cx="160" cy="40" r="11" fill={hairHex} stroke={INK} strokeWidth={SW} />
          <path
            d="M 106 104 C 104 62 128 44 160 44 C 192 44 216 62 214 104 Z"
            fill={hairHex}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <rect
            x="103"
            y="88"
            width="114"
            height="20"
            rx="8"
            fill={hairHex}
            stroke={INK}
            strokeWidth={SW}
          />
          <path
            d="M 124 89 L 124 107 M 144 89 L 144 107 M 164 89 L 164 107 M 184 89 L 184 107 M 200 89 L 200 107"
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* 10. STUDIO HEADPHONES */}
      {peep.extra === 'headphones' && (
        <g>
          <path
            d="M 96 130 C 94 64 124 44 160 44 C 196 44 226 64 224 130"
            fill="none"
            stroke={INK}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M 96 130 C 94 64 124 44 160 44 C 196 44 226 64 224 130"
            fill="none"
            stroke="#52525B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect
            x="88"
            y="116"
            width="18"
            height="38"
            rx="9"
            fill="#27272A"
            stroke={INK}
            strokeWidth={SW}
          />
          <rect
            x="214"
            y="116"
            width="18"
            height="38"
            rx="9"
            fill="#27272A"
            stroke={INK}
            strokeWidth={SW}
          />
        </g>
      )}
    </svg>
  );
};
