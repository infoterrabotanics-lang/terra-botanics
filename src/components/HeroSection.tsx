import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { FEATURE_TICKER_ITEMS, HERO_SLIDES } from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';
import { BrandMarkG, GrassEdgeSvg } from './BrandSvg';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onContactPress: () => void;
  onShopNowPress: () => void;
}

const HERO_IMAGES = [
  require('../../assets/images/hero-field.jpg'),
  require('../../assets/images/seedlings-soil.jpg'),
];

const SLIDE_INTERVAL_MS = 4500;
const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function HeroSection({
  activeNavId,
  onSelectNav,
  onContactPress,
  onShopNowPress,
}: HeroSectionProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const [slideIndex, setSlideIndex] = useState(0);
  const slideIndexRef = useRef(0);
  const [bgOpacities] = useState(() =>
    HERO_IMAGES.map((_, idx) => new Animated.Value(idx === 0 ? 1 : 0))
  );
  const [textOpacity] = useState(() => new Animated.Value(1));
  const [textScale] = useState(() => new Animated.Value(1));
  const isTransitioningRef = useRef(false);

  const currentSlide = HERO_SLIDES[slideIndex];

  const transitionToSlide = useCallback(
    (nextIndex: number) => {
      if (isTransitioningRef.current || nextIndex === slideIndexRef.current) {
        return;
      }
      isTransitioningRef.current = true;
      const prevIndex = slideIndexRef.current;

      // Crossfade background images and fade out current text
      Animated.parallel([
        Animated.timing(bgOpacities[prevIndex], {
          toValue: 0,
          duration: 750,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(bgOpacities[nextIndex], {
          toValue: 1,
          duration: 750,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(textOpacity, {
          toValue: 0,
          duration: 220,
          easing: Easing.out(Easing.ease),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]).start(() => {
        slideIndexRef.current = nextIndex;
        setSlideIndex(nextIndex);

        // Start incoming text slightly larger and settle smoothly to exact size (1.0)
        textScale.setValue(1.12);

        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 600,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(textScale, {
            toValue: 1,
            duration: 650,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]).start(() => {
          isTransitioningRef.current = false;
        });
      });
    },
    [bgOpacities, textOpacity, textScale]
  );

  // Auto-cycle hero slides every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next =
        slideIndexRef.current === HERO_SLIDES.length - 1
          ? 0
          : slideIndexRef.current + 1;
      transitionToSlide(next);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [transitionToSlide]);

  const handlePrev = () => {
    const prev =
      slideIndexRef.current === 0
        ? HERO_SLIDES.length - 1
        : slideIndexRef.current - 1;
    transitionToSlide(prev);
  };

  const handleNext = () => {
    const next =
      slideIndexRef.current === HERO_SLIDES.length - 1
        ? 0
        : slideIndexRef.current + 1;
    transitionToSlide(next);
  };

  const renderTickerIcon = (
    icon: 'tractor' | 'globe' | 'leaf' | 'sprout'
  ) => {
    switch (icon) {
      case 'tractor':
        return (
          <MaterialCommunityIcons
            name="tractor-variant"
            size={18}
            color={COLORS.primaryGreen}
          />
        );
      case 'globe':
        return (
          <MaterialCommunityIcons
            name="earth"
            size={18}
            color="#2E86AB"
          />
        );
      case 'leaf':
        return (
          <MaterialCommunityIcons
            name="leaf"
            size={18}
            color={COLORS.accentGreen}
          />
        );
      case 'sprout':
        return (
          <MaterialCommunityIcons
            name="sprout"
            size={18}
            color={COLORS.primaryGreen}
          />
        );
    }
  };

  return (
    <View style={styles.outerWrapper}>
      <View style={[styles.heroBg, compact && styles.heroBgCompact]}>
        {/* Crossfading Hero Background Images */}
        {HERO_IMAGES.map((imgSource, idx) => (
          <Animated.Image
            key={`hero-bg-${idx}`}
            source={imgSource}
            style={[
              styles.heroBgImage,
              Platform.OS === 'web' ? styles.heroBgWebFilter : undefined,
              { opacity: bgOpacities[idx] },
            ]}
            resizeMode="cover"
          />
        ))}

        {/* Atmospheric misty dark-green overlay */}
        <View style={styles.overlay} />

        {/* Large Brand Watermark on Left */}
        {!compact ? (
          <View style={styles.watermarkWrapper} pointerEvents="none">
            <BrandMarkG size={440} opacity={0.42} />
          </View>
        ) : null}

        {/* Top Navbar */}
        <Navbar activeNavId={activeNavId} onSelectNav={onSelectNav} />

        {/* Hero Center Content + Left/Right Slider Arrows */}
        <View
          style={[styles.heroContentRow, compact && styles.heroContentRowCompact]}
        >
          {!compact ? (
            <Pressable
              style={styles.sliderArrow}
              onPress={handlePrev}
              accessibilityLabel="Previous slide"
            >
              <Feather
                name="chevron-left"
                size={20}
                color={COLORS.primaryGreen}
              />
            </Pressable>
          ) : null}

          <Animated.View
            style={[
              styles.centerContent,
              compact && styles.centerContentCompact,
              {
                opacity: textOpacity,
                transform: [{ scale: textScale }],
              },
            ]}
          >
            <View style={styles.badgePill}>
              <Text style={styles.badgeText}>{currentSlide.badge}</Text>
            </View>

            <Text
              style={[styles.heroHeadline, compact && styles.heroHeadlineCompact]}
            >
              {currentSlide.titleLine1}
              {'\n'}
              {currentSlide.titleLine2}
            </Text>

            {currentSlide.subtitle ? (
              <Text style={styles.heroSubtitle}>{currentSlide.subtitle}</Text>
            ) : null}

            <Pressable style={styles.ctaButton} onPress={onContactPress}>
              <Text style={styles.ctaText}>{currentSlide.ctaLabel}</Text>
              <Feather name="send" size={16} color={COLORS.primaryGreen} />
            </Pressable>
          </Animated.View>

          {!compact ? (
            <Pressable
              style={styles.sliderArrow}
              onPress={handleNext}
              accessibilityLabel="Next slide"
            >
              <Feather
                name="chevron-right"
                size={20}
                color={COLORS.primaryGreen}
              />
            </Pressable>
          ) : null}
        </View>

        {/* Jagged Grass Bottom Edge */}
        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </View>

      {/* Floating Feature Strip overlapping hero bottom */}
      <View
        style={[
          styles.featureStripContainer,
          compact && styles.featureStripContainerCompact,
        ]}
      >
        <View
          style={[styles.featureStripCard, compact && styles.featureStripCardCompact]}
        >
          <View
            style={[styles.featureItemsRow, compact && styles.featureItemsRowCompact]}
          >
            {FEATURE_TICKER_ITEMS.map((item, idx) => (
              <React.Fragment key={item.id}>
                <View style={styles.featureItem}>
                  {renderTickerIcon(item.icon)}
                  <Text style={styles.featureLabel}>{item.label}</Text>
                </View>
                {!compact && idx < FEATURE_TICKER_ITEMS.length - 1 && (
                  <View style={styles.featureDivider} />
                )}
              </React.Fragment>
            ))}
          </View>

          <Pressable
            style={[styles.shopNowBtn, compact && styles.shopNowBtnCompact]}
            onPress={onShopNowPress}
          >
            <Text style={styles.shopNowText}>SHOP NOW</Text>
            <Feather name="log-in" size={15} color={COLORS.white} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingBottom: 38,
  },
  heroBg: {
    width: '100%',
    minHeight: 590,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  heroBgImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  heroBgWebFilter: {
    filter: 'saturate(1.75) contrast(1.18) brightness(0.94) hue-rotate(-6deg)',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(16, 78, 24, 0.42)',
  },
  watermarkWrapper: {
    position: 'absolute',
    left: 24,
    top: 120,
  },
  heroContentRow: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingBottom: 110,
    minHeight: 410,
  },
  sliderArrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  badgePill: {
    backgroundColor: '#1E6B23',
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 4,
    marginBottom: 20,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  heroHeadline: {
    color: COLORS.white,
    fontSize: 54,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 64,
    letterSpacing: -0.5,
    marginBottom: 18,
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.94)',
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    maxWidth: 640,
    marginBottom: 26,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: 8,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  ctaText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  grassEdgeWrapper: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 32,
  },
  featureStripContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    marginTop: -44,
    zIndex: 25,
  },
  featureStripCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#EEF2EE',
  },
  featureItemsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.darkGreen,
  },
  featureDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#DCE3DD',
  },
  shopNowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E7D32',
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 6,
    gap: 8,
  },
  shopNowText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroBgCompact: {
    minHeight: 480,
  },
  heroContentRowCompact: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 56,
    minHeight: 0,
  },
  centerContentCompact: {
    paddingHorizontal: 0,
  },
  heroHeadlineCompact: {
    fontSize: 34,
    lineHeight: 42,
    marginBottom: 14,
  },
  featureStripContainerCompact: {
    marginTop: -26,
    paddingHorizontal: 18,
  },
  featureStripCardCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
    paddingHorizontal: 18,
    paddingVertical: 18,
    gap: 18,
  },
  featureItemsRowCompact: {
    flex: undefined,
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  shopNowBtnCompact: {
    alignSelf: 'center',
  },
});
