import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import { FooterSection } from './FooterSection';

interface CtaFooterBandProps {
  onSelectNav: (id: string) => void;
  onGetQuotePress?: () => void;
  onReadMorePress?: () => void;
  onScrollToTop: () => void;
}

const footerFoliageBg = require('../../assets/images/hero-field.jpg');

export function CtaFooterBand({
  onSelectNav,
  onGetQuotePress,
  onReadMorePress,
  onScrollToTop,
}: CtaFooterBandProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;

  return (
    <View style={styles.bottomStrip}>
      {/* Clipped Background Image + Dark Overlay */}
      <View style={styles.bgClipLayer} pointerEvents="none">
        <Image
          source={footerFoliageBg}
          style={styles.bgImage}
          resizeMode="cover"
        />
        <View style={styles.bottomOverlay} />
      </View>

      {/* Overlapping Green CTA Banner */}
      <View style={[styles.ctaContainer, compact && styles.ctaContainerCompact]}>
        <View style={[styles.ctaCard, compact && styles.ctaCardCompact]}>
          <View style={styles.leafDecorLeft} pointerEvents="none">
            <MaterialCommunityIcons
              name="leaf"
              size={120}
              color="rgba(255,255,255,0.08)"
            />
          </View>
          <View style={styles.leafDecorRight} pointerEvents="none">
            <MaterialCommunityIcons
              name="leaf"
              size={140}
              color="rgba(255,255,255,0.08)"
            />
          </View>

          <Text style={[styles.ctaHeading, compact && styles.ctaHeadingCompact]}>
            Looking for Free Soil Advice{'\n'}or Bulk Organic Manure Orders?
          </Text>

          <View
            style={[styles.ctaButtonsRow, compact && styles.ctaButtonsRowCompact]}
          >
            <Pressable style={styles.quoteBtn} onPress={onGetQuotePress}>
              <Text style={styles.quoteBtnText}>GET A QUOTE</Text>
              <Feather
                name="arrow-right"
                size={14}
                color={COLORS.darkGreen}
              />
            </Pressable>

            <Pressable style={styles.readMoreBtn} onPress={onReadMorePress}>
              <Text style={styles.readMoreBtnText}>READ MORE</Text>
              <Feather name="arrow-right" size={14} color={COLORS.white} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* Scroll to Top Button */}
      <Pressable
        style={[styles.scrollTopBtn, compact && styles.scrollTopBtnCompact]}
        onPress={onScrollToTop}
        accessibilityLabel="Scroll to top"
      >
        <Feather name="arrow-up" size={16} color={COLORS.darkGreen} />
      </Pressable>

      {/* 4-Column Footer & Copyright Strip */}
      <FooterSection onSelectNav={onSelectNav} />
    </View>
  );
}

const styles = StyleSheet.create({
  bottomStrip: {
    width: '100%',
    position: 'relative',
  },
  bgClipLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  bottomOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 34, 16, 0.72)',
  },
  ctaContainer: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    marginTop: -76,
    zIndex: 5,
  },
  ctaCard: {
    backgroundColor: '#2E8B2D',
    borderTopLeftRadius: 36,
    borderBottomRightRadius: 36,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 52,
    paddingVertical: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 8,
  },
  leafDecorLeft: {
    position: 'absolute',
    left: '26%',
    top: -18,
    transform: [{ rotate: '25deg' }],
  },
  leafDecorRight: {
    position: 'absolute',
    right: '14%',
    bottom: -24,
    transform: [{ rotate: '-20deg' }],
  },
  ctaHeading: {
    color: COLORS.white,
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 34,
    letterSpacing: -0.3,
    flex: 1,
    zIndex: 2,
  },
  ctaButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    zIndex: 2,
  },
  quoteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 15,
    borderRadius: 6,
    gap: 10,
  },
  quoteBtnText: {
    color: COLORS.darkGreen,
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  readMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 6,
    gap: 10,
  },
  readMoreBtnText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  scrollTopBtn: {
    position: 'absolute',
    right: 28,
    bottom: 66,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 10,
  },
  ctaContainerCompact: {
    paddingHorizontal: 18,
    marginTop: -40,
  },
  ctaCardCompact: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingHorizontal: 22,
    paddingVertical: 28,
    gap: 20,
  },
  ctaHeadingCompact: {
    fontSize: 20,
    lineHeight: 28,
    flex: undefined,
  },
  ctaButtonsRowCompact: {
    flexWrap: 'wrap',
    gap: 10,
  },
  scrollTopBtnCompact: {
    right: 16,
    bottom: 20,
  },
});
