import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Pattern,
  Rect,
  Stop,
} from 'react-native-svg';

interface BrandMarkProps {
  size?: number;
  opacity?: number;
}

/**
 * Green "G" emblem with two leaves inside, matching the Terrabotanics brand mark.
 */
export function BrandMarkG({ size = 44, opacity = 1 }: BrandMarkProps) {
  return (
    <View style={{ width: size, height: size, opacity }}>
      <Svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <Defs>
          <LinearGradient id="gGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#6BBF3B" />
            <Stop offset="55%" stopColor="#2E7D32" />
            <Stop offset="100%" stopColor="#123F1B" />
          </LinearGradient>
          <LinearGradient id="leafGrad" x1="0" y1="0" x2="0.5" y2="1">
            <Stop offset="0%" stopColor="#7ED348" />
            <Stop offset="100%" stopColor="#1B5E20" />
          </LinearGradient>
        </Defs>
        {/* Outer G arc */}
        <Path
          d="M96 34 C86 18 68 10 50 12 C24 15 8 38 10 64 C12 90 34 110 62 110 C88 110 108 92 110 66 L110 56 L62 56 L62 70 L94 70 C90 85 77 95 62 95 C42 95 26 80 25 62 C24 42 38 27 57 26 C70 25 80 31 86 40 Z"
          fill="url(#gGrad)"
        />
        {/* Left leaf */}
        <Path
          d="M57 82 C54 64 42 46 28 38 C30 56 42 74 57 82 Z"
          fill="url(#leafGrad)"
        />
        <Path
          d="M57 82 C50 67 40 53 31 42"
          stroke="#A5E876"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        {/* Right leaf */}
        <Path
          d="M59 82 C62 62 75 44 92 36 C89 56 76 74 59 82 Z"
          fill="url(#leafGrad)"
        />
        <Path
          d="M59 82 C66 66 77 52 88 40"
          stroke="#A5E876"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

/**
 * Jagged grass silhouette transition at the bottom of the hero banner.
 */
export function GrassEdgeSvg() {
  const blades = Array.from({ length: 64 }, (_, i) => {
    const x = i * 24;
    const h1 = (i % 3) * 6 + 14;
    const h2 = ((i + 1) % 4) * 5 + 10;
    return `M${x} 32 L${x + 6} ${32 - h1} L${x + 12} 32 L${x + 18} ${32 - h2} L${x + 24} 32`;
  }).join(' ');

  return (
    <Svg
      width="100%"
      height={32}
      viewBox="0 0 1536 32"
      preserveAspectRatio="none"
    >
      <Path d={`${blades} L1536 32 L0 32 Z`} fill="#FFFFFF" />
    </Svg>
  );
}

/**
 * Subtle botanical turnip/radish line-art sketch for the About Us left column.
 */
export function BotanicalTurnipSketch() {
  return (
    <Svg width={190} height={240} viewBox="0 0 190 240" fill="none">
      {/* Bulb */}
      <Path
        d="M95 152 C68 152 54 174 56 196 C58 216 76 230 95 232 C114 230 132 216 134 196 C136 174 122 152 95 152 Z"
        stroke="#B8C2BA"
        strokeWidth={1.4}
      />
      <Path
        d="M95 232 C95 236 92 238 90 240"
        stroke="#B8C2BA"
        strokeWidth={1.2}
      />
      {/* Left leaf */}
      <Path
        d="M90 152 C78 126 50 108 32 82 C20 64 28 38 48 36 C68 34 80 56 84 84 C87 108 90 134 92 152"
        stroke="#B8C2BA"
        strokeWidth={1.3}
      />
      <Path
        d="M90 148 C74 114 56 82 44 52"
        stroke="#CBD3CC"
        strokeWidth={1}
      />
      {/* Center tall leaf */}
      <Path
        d="M95 152 C92 118 82 82 84 48 C86 22 104 8 118 18 C132 28 128 60 116 90 C106 114 100 136 98 152"
        stroke="#B8C2BA"
        strokeWidth={1.3}
      />
      <Path
        d="M96 150 C96 108 100 66 110 26"
        stroke="#CBD3CC"
        strokeWidth={1}
      />
      {/* Right leaf */}
      <Path
        d="M100 152 C114 132 138 118 156 96 C168 80 162 56 144 54 C126 52 114 74 108 98 C104 118 102 138 100 152"
        stroke="#B8C2BA"
        strokeWidth={1.3}
      />
      <Path
        d="M101 148 C118 122 134 96 148 68"
        stroke="#CBD3CC"
        strokeWidth={1}
      />
    </Svg>
  );
}

/**
 * Subtle botanical cauliflower line-art sketch for the About Us right column.
 */
export function BotanicalCauliflowerSketch() {
  return (
    <Svg width={96} height={88} viewBox="0 0 96 88" fill="none">
      <Circle cx={48} cy={36} r={18} stroke="#CBD3CC" strokeWidth={1.2} />
      <Circle cx={34} cy={40} r={12} stroke="#CBD3CC" strokeWidth={1.2} />
      <Circle cx={62} cy={40} r={12} stroke="#CBD3CC" strokeWidth={1.2} />
      <Path
        d="M22 52 C14 66 24 80 48 80 C72 80 82 66 74 52"
        stroke="#CBD3CC"
        strokeWidth={1.2}
      />
    </Svg>
  );
}

/**
 * Graceful organic botanical leaf-branch line-art sketch used across section edges.
 */
export function BotanicalBranchSketch({ flip = false }: { flip?: boolean }) {
  return (
    <View style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Svg width={240} height={340} viewBox="0 0 240 340" fill="none">
        {/* Graceful S-curved main stem */}
        <Path
          d="M118 334 C122 280 144 240 138 190 C132 140 154 96 144 52"
          stroke="#D6DCD7"
          strokeWidth={1.6}
          strokeLinecap="round"
        />

        {/* Lower left wavy leaf */}
        <Path
          d="M126 244 C104 226 68 238 42 214 C64 198 104 202 126 244 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M126 244 C98 224 72 222 46 215"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Lower right curved leaf */}
        <Path
          d="M132 254 C156 246 184 268 198 294 C170 296 146 280 132 254 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M132 254 C156 266 176 280 194 292"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Mid right sweeping leaf */}
        <Path
          d="M140 186 C164 176 196 154 212 118 C182 124 156 148 140 186 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M140 186 C168 162 188 142 208 122"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Mid left slender leaf */}
        <Path
          d="M137 166 C118 144 88 122 86 84 C112 96 132 126 137 166 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M137 166 C118 138 102 114 88 88"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Upper right leaf */}
        <Path
          d="M144 126 C164 114 186 90 192 56 C168 68 150 94 144 126 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M144 126 C162 102 178 82 190 60"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Top crown leaf */}
        <Path
          d="M144 92 C126 70 118 42 122 10 C142 28 152 60 144 92 Z"
          stroke="#D6DCD7"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <Path
          d="M144 92 C134 64 126 40 123 14"
          stroke="#E2E7E3"
          strokeWidth={1.1}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

export type EcoBadgeKind =
  | 'greenleaf'
  | 'threetree'
  | 'greentree'
  | 'greenforest'
  | 'greentree2';

/**
 * Crisp watermark-free SVG eco partner logos matching the Contact page strip.
 */
export function EcoPartnerLogo({ kind }: { kind: EcoBadgeKind }) {
  const renderIcon = () => {
    switch (kind) {
      case 'greenleaf':
        return (
          <Svg width={78} height={72} viewBox="0 0 64 60" fill="none">
            <Path
              d="M32 6 C16 18 14 38 32 52 C50 38 48 18 32 6 Z"
              stroke="#68B534"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <Path
              d="M32 10 L32 54 M32 22 L22 30 M32 30 L42 38 M32 36 L22 42 M32 18 L40 24"
              stroke="#68B534"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </Svg>
        );
      case 'threetree':
        return (
          <Svg width={108} height={72} viewBox="0 0 88 60" fill="none">
            <Circle cx={20} cy={30} r={13} stroke="#68B534" strokeWidth={2} />
            <Path d="M20 26 L20 52" stroke="#68B534" strokeWidth={2} strokeLinecap="round" />
            <Circle cx={44} cy={22} r={16} stroke="#68B534" strokeWidth={2} fill="#FFFFFF" />
            <Path d="M44 16 L44 52" stroke="#68B534" strokeWidth={2.2} strokeLinecap="round" />
            <Circle cx={68} cy={30} r={13} stroke="#68B534" strokeWidth={2} />
            <Path d="M68 26 L68 52" stroke="#68B534" strokeWidth={2} strokeLinecap="round" />
          </Svg>
        );
      case 'greentree':
        return (
          <Svg width={86} height={72} viewBox="0 0 68 60" fill="none">
            <Circle cx={34} cy={24} r={18} stroke="#68B534" strokeWidth={2} />
            <Path
              d="M34 52 L34 20 M34 32 L24 24 M34 28 L44 20 M24 18 L28 24 M44 14 L40 20 M22 30 L34 36 M46 28 L34 34"
              stroke="#68B534"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </Svg>
        );
      case 'greenforest':
        return (
          <Svg width={108} height={72} viewBox="0 0 88 60" fill="none">
            <Path d="M20 10 C11 20 11 36 20 44 C29 36 29 20 20 10 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M20 14 L20 52 M20 24 L15 29 M20 30 L25 35" stroke="#68B534" strokeWidth={1.6} strokeLinecap="round" />
            <Path d="M44 4 C33 16 33 36 44 46 C55 36 55 16 44 4 Z" stroke="#68B534" strokeWidth={2} />
            <Path d="M44 8 L44 52 M44 20 L38 26 M44 28 L50 34" stroke="#68B534" strokeWidth={1.8} strokeLinecap="round" />
            <Path d="M68 10 C59 20 59 36 68 44 C77 36 77 20 68 10 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M68 14 L68 52 M68 24 L63 29 M68 30 L73 35" stroke="#68B534" strokeWidth={1.6} strokeLinecap="round" />
          </Svg>
        );
      case 'greentree2':
        return (
          <Svg width={86} height={72} viewBox="0 0 68 60" fill="none">
            <Path d="M34 52 L34 26" stroke="#68B534" strokeWidth={2.2} strokeLinecap="round" />
            <Path d="M34 6 C29 14 29 22 34 26 C39 22 39 14 34 6 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M16 14 C16 22 24 27 32 27 C30 19 23 14 16 14 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M52 14 C45 14 38 19 36 27 C44 27 52 22 52 14 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M14 32 C18 39 26 41 33 37 C29 31 21 29 14 32 Z" stroke="#68B534" strokeWidth={1.9} />
            <Path d="M54 32 C47 29 39 31 35 37 C42 41 50 39 54 32 Z" stroke="#68B534" strokeWidth={1.9} />
          </Svg>
        );
    }
  };

  const labelMap: Record<EcoBadgeKind, { first: string; second: string; sub: string; greenFirst?: boolean }> = {
    greenleaf: { first: 'GREEN', second: 'LEAF', sub: 'PURE ORGANIC' },
    threetree: { first: 'THREE', second: 'TREE', sub: 'SOIL NUTRITION' },
    greentree: { first: 'GREEN', second: 'TREE', sub: '100% NATURAL', greenFirst: true },
    greenforest: { first: 'GREEN', second: 'FOREST', sub: 'ECO FRIENDLY' },
    greentree2: { first: 'GREEN', second: 'TREE', sub: 'FARM TRUSTED', greenFirst: true },
  };

  const info = labelMap[kind];

  return (
    <View style={ecoStyles.wrapper}>
      {renderIcon()}
      <Text style={ecoStyles.titleRow}>
        <Text style={info.greenFirst ? ecoStyles.greenWord : ecoStyles.darkWord}>
          {info.first}
        </Text>
        <Text style={info.greenFirst ? ecoStyles.darkWord : ecoStyles.lightWord}>
          {info.second}
        </Text>
      </Text>
      <Text style={ecoStyles.slogan}>{info.sub}</Text>
    </View>
  );
}

const ecoStyles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 6,
  },
  titleRow: {
    fontSize: 21,
    letterSpacing: 0.7,
    marginTop: 4,
  },
  darkWord: {
    fontWeight: '800',
    color: '#1E293B',
  },
  lightWord: {
    fontWeight: '400',
    color: '#334155',
  },
  greenWord: {
    fontWeight: '800',
    color: '#4CA63E',
  },
  slogan: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    letterSpacing: 1.4,
  },
});

interface ProductBagGraphicProps {
  bagColor: 'white' | 'yellow';
  accentColor: string;
  subtitle: string;
}

/**
 * Crisp vector-styled manure bag matching the Krishi Pragati packaging in the Figma design.
 */
export function ProductBagGraphic({
  bagColor,
  accentColor,
  subtitle,
}: ProductBagGraphicProps) {
  const isYellow = bagColor === 'yellow';
  const fill = isYellow ? '#F8D748' : '#F7F8FA';
  const border = isYellow ? '#E5BE28' : '#D9DFE6';

  return (
    <View style={[bagStyles.bagWrapper, { backgroundColor: fill, borderColor: border }]}>
      {/* Top seal */}
      <View style={bagStyles.topSeal} />

      {/* Header curved stripes */}
      <View style={bagStyles.headerRow}>
        <Text style={bagStyles.isoText}>PURE ORGANIC SOIL NUTRITION</Text>
        <Text style={bagStyles.gujaratiTop}>स्वस्थ मिट्टी, समृद्ध किसान</Text>
      </View>

      {/* Emblem */}
      <View style={[bagStyles.emblemCircle, { borderColor: accentColor }]}>
        <Svg width={28} height={28} viewBox="0 0 32 32" fill="none">
          <Circle cx={16} cy={10} r={4} fill={accentColor} />
          <Path
            d="M8 24 C10 17 22 17 24 24"
            stroke={accentColor}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </Svg>
      </View>

      {/* Red brand block */}
      <View style={bagStyles.brandBox}>
        <Text style={bagStyles.brandSmall}>PURE MANURE</Text>
        <Text style={bagStyles.brandLarge}>TERRA</Text>
      </View>

      {/* Product pill */}
      <View style={[bagStyles.productPill, { borderColor: accentColor }]}>
        <Text style={[bagStyles.productPillText, { color: accentColor }]} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      {/* Spec lines */}
      <View style={bagStyles.specBox}>
        <View style={bagStyles.specLine} />
        <View style={bagStyles.specLineShort} />
      </View>

      {/* Footer manufacturer strip */}
      <View style={bagStyles.footerBox}>
        <Text style={bagStyles.footerTitle}>TERRABOTANICS</Text>
        <Text style={bagStyles.footerSub}>Bambori, Bundi, Rajasthan</Text>
      </View>
    </View>
  );
}

const bagStyles = StyleSheet.create({
  bagWrapper: {
    width: 158,
    height: 204,
    borderRadius: 10,
    borderWidth: 1.5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  topSeal: {
    width: '86%',
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  headerRow: {
    alignItems: 'center',
  },
  isoText: {
    fontSize: 5.5,
    fontWeight: '700',
    color: '#B91C1C',
    letterSpacing: 0.3,
  },
  gujaratiTop: {
    fontSize: 6.5,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 1,
  },
  emblemCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBox: {
    backgroundColor: '#DC2626',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 3,
    alignItems: 'center',
    width: '82%',
  },
  brandSmall: {
    color: '#FFFFFF',
    fontSize: 7,
    fontWeight: '700',
  },
  brandLarge: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 15,
  },
  productPill: {
    borderWidth: 1.5,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    width: '90%',
    alignItems: 'center',
  },
  productPillText: {
    fontSize: 7.5,
    fontWeight: '700',
  },
  specBox: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 3,
    padding: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    gap: 3,
  },
  specLine: {
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(220, 38, 38, 0.25)',
    borderRadius: 1,
  },
  specLineShort: {
    height: 3,
    width: '70%',
    backgroundColor: 'rgba(30, 41, 59, 0.2)',
    borderRadius: 1,
  },
  footerBox: {
    width: '92%',
    borderTopWidth: 1.5,
    borderTopColor: '#1E3A8A',
    paddingTop: 3,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 5.5,
    fontWeight: '800',
    color: '#1E3A8A',
  },
  footerSub: {
    fontSize: 4.8,
    color: '#334155',
  },
});

/**
 * Subtle tiled leaf pattern background for form and quote panels.
 */
export function LeafPatternBackground() {
  return (
    <Svg width="100%" height="100%" preserveAspectRatio="none">
      <Defs>
        <Pattern
          id="tbLeafTile"
          width={110}
          height={110}
          patternUnits="userSpaceOnUse"
        >
          {/* Main diagonal leaf */}
          <Path
            d="M24 78 C20 48 42 22 76 16 C74 52 52 74 24 78 Z"
            fill="rgba(164, 182, 152, 0.14)"
          />
          <Path
            d="M24 78 C44 54 60 36 74 18"
            stroke="rgba(148, 168, 136, 0.22)"
            strokeWidth={1.2}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M40 60 L34 44 M52 46 L46 32 M44 54 L60 50 M56 42 L70 38"
            stroke="rgba(148, 168, 136, 0.18)"
            strokeWidth={1}
            strokeLinecap="round"
            fill="none"
          />

          {/* Secondary smaller leaf */}
          <Path
            d="M78 102 C74 84 86 68 104 64 C104 82 94 96 78 102 Z"
            fill="rgba(164, 182, 152, 0.1)"
          />
          <Path
            d="M78 102 C88 88 96 76 103 65"
            stroke="rgba(148, 168, 136, 0.18)"
            strokeWidth={1}
            strokeLinecap="round"
            fill="none"
          />
        </Pattern>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill="url(#tbLeafTile)" />
    </Svg>
  );
}

/**
 * Friendly illustrated farmer avatar badge for client testimonial cards.
 */
export function FarmerAvatarSvg({ size = 64 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: 16, overflow: 'hidden' }}>
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Rect x="0" y="0" width="64" height="64" rx="16" fill="#E3F2E6" />
        {/* Straw hat crown & brim */}
        <Path
          d="M22 22 C22 14 42 14 42 22 Z"
          fill="#E6B86A"
        />
        <Path
          d="M14 23 C22 20 42 20 50 23 C42 25 22 25 14 23 Z"
          fill="#D4A04D"
        />
        {/* Head */}
        <Circle cx="32" cy="29" r="7.5" fill="#F2C6A0" />
        {/* Shirt & green farmer overalls */}
        <Path
          d="M18 58 C18 44 24 39 32 39 C40 39 46 44 46 58 Z"
          fill="#F59E0B"
        />
        <Path
          d="M23 41 L27 41 L27 58 L37 58 L37 41 L41 41 L41 58 L23 58 Z"
          fill="#1B6E1D"
        />
        <Rect x="23" y="45" width="18" height="13" fill="#1B6E1D" />
        {/* Small sprout held in hand */}
        <Path
          d="M21 48 L21 38"
          stroke="#2E8B2D"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        <Path
          d="M21 41 C17 40 16 36 19 35 C21 35 22 38 21 41 Z"
          fill="#4CA63E"
        />
      </Svg>
    </View>
  );
}
