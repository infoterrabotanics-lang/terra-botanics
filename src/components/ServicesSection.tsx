import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SERVICES_ITEMS, ServiceItem } from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';
import { BotanicalBranchSketch } from './BrandSvg';

const servicesBg = require('../../assets/images/services-bg.jpg');

export function ServicesSection() {
  const { width } = useWindowDimensions();
  const compact = width < 900;

  const renderIcon = (icon: ServiceItem['icon']) => {
    switch (icon) {
      case 'calendar-check':
        return (
          <MaterialCommunityIcons
            name="calendar-check"
            size={28}
            color="#1B6B24"
          />
        );
      case 'truck-fast':
        return (
          <MaterialCommunityIcons
            name="truck-fast"
            size={30}
            color="#1B6B24"
          />
        );
      case 'book':
        return (
          <MaterialCommunityIcons
            name="book-open-page-variant"
            size={28}
            color="#1B6B24"
          />
        );
      case 'trophy':
        return (
          <MaterialCommunityIcons
            name="trophy-outline"
            size={30}
            color="#1B6B24"
          />
        );
    }
  };

  return (
    <View style={styles.sectionWrapper}>
      {/* Upper Dark Rustic Banner */}
      <ImageBackground
        source={servicesBg}
        style={[styles.bannerBg, compact && styles.bannerBgCompact]}
        resizeMode="cover"
      >
        <View style={styles.bannerOverlay} />
        <View
          style={[styles.bannerContent, compact && styles.bannerContentCompact]}
        >
          <Text style={styles.eyebrow}>WHY CHOOSE TERRABOTANICS</Text>
          <Text style={[styles.headline, compact && styles.headlineCompact]}>
            Built to Support{'\n'}Every Harvest.
          </Text>
        </View>
      </ImageBackground>

      {/* Lower White Area with Subtle Leaf Sketches & Overlapping Cards */}
      <View
        style={[styles.lowerWhiteArea, compact && styles.lowerWhiteAreaCompact]}
      >
        {!compact ? (
          <>
            <View style={styles.leftSketch} pointerEvents="none">
              <BotanicalBranchSketch />
            </View>
            <View style={styles.rightSketch} pointerEvents="none">
              <BotanicalBranchSketch flip />
            </View>
          </>
        ) : null}

        <View
          style={[styles.cardsContainer, compact && styles.cardsContainerCompact]}
        >
          <View style={styles.cardsGrid}>
            {SERVICES_ITEMS.map((item) => (
              <View
                key={item.id}
                style={[styles.serviceCard, compact && styles.serviceCardCompact]}
              >
                <View
                  style={[styles.iconCircle, compact && styles.iconCircleCompact]}
                >
                  {renderIcon(item.icon)}
                </View>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrapper: {
    width: '100%',
    backgroundColor: COLORS.white,
  },
  bannerBg: {
    width: '100%',
    height: 360,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(14, 18, 15, 0.56)',
  },
  bannerContent: {
    alignItems: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingBottom: 64,
    zIndex: 2,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6BBF3B',
    letterSpacing: 1.4,
    marginBottom: 14,
  },
  headline: {
    fontSize: 44,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 54,
    letterSpacing: -0.5,
  },
  lowerWhiteArea: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingBottom: 80,
    position: 'relative',
    overflow: 'hidden',
  },
  leftSketch: {
    position: 'absolute',
    left: 36,
    bottom: -10,
    opacity: 0.75,
  },
  rightSketch: {
    position: 'absolute',
    right: 36,
    bottom: -10,
    opacity: 0.75,
  },
  cardsContainer: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    marginTop: -120,
    zIndex: 5,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    justifyContent: 'space-between',
  },
  serviceCard: {
    flex: 1,
    minWidth: 220,
    backgroundColor: '#F7F8F7',
    borderRadius: 12,
    paddingVertical: 46,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#EDF1ED',
  },
  iconCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.darkGreen,
    textAlign: 'center',
  },
  bannerBgCompact: {
    height: 250,
  },
  bannerContentCompact: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headlineCompact: {
    fontSize: 30,
    lineHeight: 38,
  },
  lowerWhiteAreaCompact: {
    paddingBottom: 48,
  },
  cardsContainerCompact: {
    marginTop: -60,
    paddingHorizontal: 20,
  },
  serviceCardCompact: {
    flex: undefined,
    width: '100%',
    minWidth: 0,
    paddingVertical: 26,
    gap: 16,
  },
  iconCircleCompact: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
