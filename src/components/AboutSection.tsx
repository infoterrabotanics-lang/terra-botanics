import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import {
  BotanicalCauliflowerSketch,
  BotanicalTurnipSketch,
} from './BrandSvg';

interface AboutSectionProps {
  onAboutLinkPress?: () => void;
}

const farmerPhoto = require('../../assets/images/farmer-soil.jpg');
const seedlingsPhoto = require('../../assets/images/seedlings-soil.jpg');

export function AboutSection({ onAboutLinkPress }: AboutSectionProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;

  return (
    <View style={[styles.sectionWrapper, compact && styles.sectionWrapperCompact]}>
      <View style={[styles.container, compact && styles.containerCompact]}>
        {/* Left Column */}
        <View style={[styles.leftColumn, compact && styles.leftColumnCompact]}>
          <Text style={styles.eyebrow}>ABOUT US</Text>
          <Text style={[styles.heading, compact && styles.headingCompact]}>
            Trusted by{'\n'}Progressive{'\n'}Farmers
          </Text>
          <View style={styles.sketchLeft}>
            <BotanicalTurnipSketch />
          </View>
        </View>

        {/* Right Column */}
        <View style={[styles.rightColumn, compact && styles.rightColumnCompact]}>
          {/* Intro Paragraph with Drop Cap W */}
          <View style={styles.introBlock}>
            <View style={styles.dropCapRow}>
              <Text style={styles.dropCap}>W</Text>
              <Text style={styles.introText}>
                elcome to{' '}
                <Text style={styles.introBold}>Terrabotanics</Text>, your
                dedicated partner for natural soil enrichment and sustainable
                yields. Operating from{' '}
                <Text style={styles.introBold}>Bundi, Rajasthan</Text> with our
                production unit at{' '}
                <Text style={styles.introBold}>
                  Dhabhai Krishi Farm, Bambori
                </Text>
                , we craft nutrient-rich organic manures that restore soil
                vitality and support chemical-free farming.
              </Text>
            </View>

            <View
              style={[styles.aboutLinkRow, compact && styles.aboutLinkRowCompact]}
            >
              <Pressable onPress={onAboutLinkPress} style={styles.aboutLinkBtn}>
                <Text style={styles.aboutLinkText}>About Us</Text>
              </Pressable>
              {!compact ? (
                <View style={styles.sketchRight} pointerEvents="none">
                  <BotanicalCauliflowerSketch />
                </View>
              ) : null}
            </View>
          </View>

          {/* Dual Photo Cards + Overlapping 20 Years Circular Badge */}
          <View
            style={[styles.photosWrapper, compact && styles.photosWrapperCompact]}
          >
            <View
              style={[styles.photoCardLeft, compact && styles.photoCardCompact]}
            >
              <Image
                source={farmerPhoto}
                style={styles.photoImage}
                resizeMode="cover"
              />
            </View>

            <View
              style={[styles.photoCardRight, compact && styles.photoCardCompact]}
            >
              <Image
                source={seedlingsPhoto}
                style={styles.photoImage}
                resizeMode="cover"
              />
            </View>

            {/* Centered Overlapping Badge */}
            <View style={styles.yearsBadgeOuter}>
              <View style={styles.yearsBadgeInner}>
                <MaterialCommunityIcons
                  name="home-group"
                  size={24}
                  color={COLORS.white}
                />
                <Text style={styles.yearsBadgeText}>
                  For Over 20{'\n'}Years
                </Text>
              </View>
            </View>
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
    paddingTop: 56,
    paddingBottom: 72,
  },
  container: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 48,
  },
  leftColumn: {
    width: '28%',
    minWidth: 230,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryGreen,
    letterSpacing: 1.4,
    marginBottom: 14,
  },
  heading: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.darkGreen,
    lineHeight: 50,
    letterSpacing: -0.6,
  },
  sketchLeft: {
    marginTop: 28,
    marginLeft: 4,
  },
  rightColumn: {
    flex: 1,
  },
  introBlock: {
    position: 'relative',
    marginBottom: 24,
  },
  dropCapRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dropCap: {
    fontSize: 44,
    fontWeight: '800',
    color: COLORS.darkGreen,
    lineHeight: 46,
    marginRight: 8,
    marginTop: 2,
  },
  introText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  introBold: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  aboutLinkRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 4,
    position: 'relative',
    minHeight: 48,
  },
  aboutLinkBtn: {
    paddingVertical: 4,
    paddingHorizontal: 6,
    zIndex: 2,
    marginRight: 36,
  },
  aboutLinkText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.primaryGreen,
    textDecorationLine: 'underline',
  },
  sketchRight: {
    position: 'absolute',
    right: -10,
    top: -12,
    opacity: 0.75,
  },
  photosWrapper: {
    flexDirection: 'row',
    gap: 20,
    position: 'relative',
    alignItems: 'center',
  },
  photoCardLeft: {
    flex: 1,
    height: 360,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E5EAE5',
  },
  photoCardRight: {
    flex: 1,
    height: 360,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
    backgroundColor: '#E5EAE5',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  yearsBadgeOuter: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    marginLeft: -64,
    marginTop: -64,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#2E7D32',
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 8,
  },
  yearsBadgeInner: {
    flex: 1,
    borderRadius: 60,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  yearsBadgeText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 19,
  },
  sectionWrapperCompact: {
    paddingTop: 40,
    paddingBottom: 48,
  },
  containerCompact: {
    flexDirection: 'column',
    gap: 24,
    paddingHorizontal: 20,
  },
  leftColumnCompact: {
    width: '100%',
    minWidth: 0,
    alignItems: 'center',
  },
  headingCompact: {
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
  },
  rightColumnCompact: {
    flex: undefined,
    width: '100%',
  },
  aboutLinkRowCompact: {
    justifyContent: 'center',
  },
  photosWrapperCompact: {
    flexDirection: 'column',
    gap: 16,
  },
  photoCardCompact: {
    flex: undefined,
    width: '100%',
    height: 300,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
});
