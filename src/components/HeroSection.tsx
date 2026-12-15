import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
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

const heroBg = require('../../assets/images/hero-field.jpg');

export function HeroSection({
  activeNavId,
  onSelectNav,
  onContactPress,
  onShopNowPress,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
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
      <ImageBackground source={heroBg} style={styles.heroBg} resizeMode="cover">
        {/* Atmospheric misty dark-green overlay */}
        <View style={styles.overlay} />

        {/* Large Brand Watermark on Left */}
        <View style={styles.watermarkWrapper} pointerEvents="none">
          <BrandMarkG size={440} opacity={0.42} />
        </View>

        {/* Top Navbar */}
        <Navbar activeNavId={activeNavId} onSelectNav={onSelectNav} />

        {/* Hero Center Content + Left/Right Slider Arrows */}
        <View style={styles.heroContentRow}>
          <Pressable
            style={styles.sliderArrow}
            onPress={handlePrev}
            accessibilityLabel="Previous slide"
          >
            <Feather name="chevron-left" size={20} color={COLORS.primaryGreen} />
          </Pressable>

          <View style={styles.centerContent}>
            <View style={styles.badgePill}>
              <Text style={styles.badgeText}>{currentSlide.badge}</Text>
            </View>

            <Text style={styles.heroHeadline}>
              {currentSlide.titleLine1}
              {'\n'}
              {currentSlide.titleLine2}
            </Text>

            <Pressable style={styles.ctaButton} onPress={onContactPress}>
              <Text style={styles.ctaText}>{currentSlide.ctaLabel}</Text>
              <Feather name="send" size={16} color={COLORS.primaryGreen} />
            </Pressable>
          </View>

          <Pressable
            style={styles.sliderArrow}
            onPress={handleNext}
            accessibilityLabel="Next slide"
          >
            <Feather name="chevron-right" size={20} color={COLORS.primaryGreen} />
          </Pressable>
        </View>

        {/* Jagged Grass Bottom Edge */}
        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </ImageBackground>

      {/* Floating Feature Strip overlapping hero bottom */}
      <View style={styles.featureStripContainer}>
        <View style={styles.featureStripCard}>
          <View style={styles.featureItemsRow}>
            {FEATURE_TICKER_ITEMS.map((item, idx) => (
              <React.Fragment key={item.id}>
                <View style={styles.featureItem}>
                  {renderTickerIcon(item.icon)}
                  <Text style={styles.featureLabel}>{item.label}</Text>
                </View>
                {idx < FEATURE_TICKER_ITEMS.length - 1 && (
                  <View style={styles.featureDivider} />
                )}
              </React.Fragment>
            ))}
          </View>

          <Pressable style={styles.shopNowBtn} onPress={onShopNowPress}>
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
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(28, 44, 34, 0.45)',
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
    marginBottom: 30,
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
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
});
