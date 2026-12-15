import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import {
  BotanicalBranchSketch,
  BrandMarkG,
  GrassEdgeSvg,
} from './BrandSvg';
import { FooterSection } from './FooterSection';
import { Navbar } from './Navbar';

interface AboutUsPageProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onScrollToTop: () => void;
  scrollY: number;
  viewportHeight: number;
}

const heroBg = require('../../assets/images/hero-field.jpg');
const sproutImg = require('../../assets/images/about-sprout.png');
const facilityThumb = require('../../assets/images/project-farmhouse.jpg');

const WHAT_WE_OFFER = [
  'Pure Vermicompost – Living Organic Soil Booster',
  'PROM – Phosphate Rich Organic Manure',
  'Neem Cake – Natural Root & Pest Protection',
  'Bio-Enriched Compost for Sustained Yields',
];

const QUALITY_RESEARCH = [
  'Balanced Macro & Micro Nutrients',
  'Active Beneficial Soil Microbes',
  'Tailored for Rajasthan Soil Conditions',
  'Zero Synthetic Chemicals or Fillers',
];

interface StatCounterItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  icon: 'medal-outline' | 'account-group-outline' | 'folder-check-outline' | 'account-star-outline';
  highlighted?: boolean;
}

const STAT_COUNTERS: StatCounterItem[] = [
  {
    id: 'stat-1',
    target: 100,
    suffix: '',
    label: 'QUALITY CHECKS',
    icon: 'medal-outline',
  },
  {
    id: 'stat-2',
    target: 48,
    suffix: 'K',
    label: 'PARTNER FARMS',
    icon: 'account-group-outline',
  },
  {
    id: 'stat-3',
    target: 62,
    suffix: 'K',
    label: 'TONS DELIVERED',
    icon: 'folder-check-outline',
    highlighted: true,
  },
  {
    id: 'stat-4',
    target: 977,
    suffix: 'K',
    label: 'HAPPY FARMERS',
    icon: 'account-star-outline',
  },
];

export function AboutUsPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
  scrollY,
  viewportHeight,
}: AboutUsPageProps) {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    STAT_COUNTERS.map(() => 0)
  );
  const [statsSectionY, setStatsSectionY] = useState<number | null>(null);
  const hasAnimatedRef = useRef(false);
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteMessage, setQuoteMessage] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);

  // Trigger count-up animation only when the stats section scrolls into view
  useEffect(() => {
    if (hasAnimatedRef.current || statsSectionY === null) {
      return;
    }
    if (scrollY + viewportHeight < statsSectionY + 80) {
      return;
    }

    hasAnimatedRef.current = true;
    const durationMs = 1500;
    const startTime = Date.now();
    let frameId: number;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(STAT_COUNTERS.map((item) => Math.round(item.target * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [scrollY, statsSectionY, viewportHeight]);

  const handleSubmitQuote = () => {
    if (!quoteName.trim() || !quoteEmail.trim()) {
      return;
    }
    setQuoteSent(true);
    setQuoteName('');
    setQuoteEmail('');
    setQuoteMessage('');
  };

  return (
    <View style={styles.pageRoot}>
      {/* Hero Banner */}
      <ImageBackground source={heroBg} style={styles.heroBg} resizeMode="cover">
        <View style={styles.heroOverlay} />
        <View style={styles.watermarkWrapper} pointerEvents="none">
          <BrandMarkG size={340} opacity={0.32} />
        </View>

        <Navbar activeNavId={activeNavId} onSelectNav={onSelectNav} />

        <View style={styles.heroContent}>
          <View style={styles.breadcrumbRow}>
            <Pressable onPress={() => onSelectNav('home')}>
              <Text style={styles.breadcrumbLink}>Home</Text>
            </Pressable>
            <Feather
              name="chevron-right"
              size={14}
              color="rgba(255,255,255,0.7)"
            />
            <Text style={styles.breadcrumbCurrent}>About Us</Text>
          </View>

          <Text style={styles.heroTitle}>About Terrabotanics</Text>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </ImageBackground>

      {/* Top 2-Column Story + Video Card */}
      <View style={styles.introSection}>
        <View style={styles.introContainer}>
          <View style={styles.introTextCol}>
            <Text style={styles.bodyText}>
              <Text style={styles.boldText}>Terrabotanics</Text> is an organic
              manure and soil nutrition venture headquartered in{' '}
              <Text style={styles.boldText}>Bundi, Rajasthan</Text>, with
              production rooted at{' '}
              <Text style={styles.boldText}>
                Dhabhai Krishi Farm, Bambori
              </Text>
              . We focus on replacing harsh chemical inputs with living,
              nutrient-dense organic fertilizers that rebuild soil structure.
            </Text>

            <Text style={styles.bodyText}>
              With a farmer-first mindset,{' '}
              <Text style={styles.boldText}>Terrabotanics</Text> produces
              Vermicompost, Neem Cake Manure, PROM, and bio-enriched compost
              blends tailored to support Indian crops and long-term land health.
            </Text>
          </View>

          <View style={styles.videoCol}>
            <Pressable
              style={styles.videoCard}
              onPress={() => setVideoPlaying((prev) => !prev)}
              accessibilityLabel="Play facility overview video"
            >
              <Image
                source={facilityThumb}
                style={styles.videoImage}
                resizeMode="cover"
              />
              <View style={styles.videoOverlay} />
              <View style={styles.playCircle}>
                <Feather
                  name={videoPlaying ? 'pause' : 'play'}
                  size={22}
                  color={COLORS.white}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Our Commitment to Sustainable Agriculture + Mission & Vision */}
      <View style={styles.commitmentSection}>
        {/* Subtle Botanical Sketches on Left & Right */}
        <View style={styles.leftSketch} pointerEvents="none">
          <BotanicalBranchSketch />
        </View>
        <View style={styles.rightSketch} pointerEvents="none">
          <BotanicalBranchSketch flip />
        </View>

        <View style={styles.commitmentContainer}>
          {/* Centered Heading flanked by Sprout Graphics */}
          <View style={styles.headingWrap}>
            <View style={styles.headingLineRow}>
              <Image
                source={sproutImg}
                style={styles.inlineSproutLeft}
                resizeMode="contain"
              />
              <Text style={styles.commitmentTitle}>
                Our Commitment to Sustainable
              </Text>
            </View>
            <View style={styles.headingLineRow}>
              <Text style={styles.commitmentTitle}>Agriculture</Text>
              <Image
                source={sproutImg}
                style={styles.inlineSproutRight}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Mission & Vision 2-Column Grid */}
          <View style={styles.missionVisionRow}>
            <View style={styles.mvCol}>
              <MaterialCommunityIcons
                name="sprout-outline"
                size={36}
                color="#2E8B2D"
              />
              <Text style={styles.mvTitle}>Our Mission</Text>
              <Text style={styles.mvText}>
                Our mission is to equip farmers with pure, reliable organic
                manures that naturally rebuild humus, strengthen crop
                resilience, reduce chemical dependency, and keep farmlands
                productive for generations.
              </Text>
            </View>

            <View style={styles.mvCol}>
              <MaterialCommunityIcons
                name="leaf"
                size={36}
                color="#2E8B2D"
              />
              <Text style={styles.mvTitle}>Our Vision</Text>
              <Text style={styles.mvText}>
                To grow as Rajasthan’s most trusted organic soil nutrition brand
                by partnering closely with farmers, nurseries, and agricultural
                distributors across India.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Premium Organic Solutions Backed by Research */}
      <View style={styles.researchSection}>
        <View style={styles.researchContainer}>
          <View style={styles.headingWrap}>
            <View style={styles.headingLineRow}>
              <Image
                source={sproutImg}
                style={styles.inlineSproutLeft}
                resizeMode="contain"
              />
              <Text style={styles.commitmentTitle}>
                Premium Organic Solutions Backed by
              </Text>
            </View>
            <View style={styles.headingLineRow}>
              <Text style={styles.commitmentTitle}>Research</Text>
              <Image
                source={sproutImg}
                style={styles.inlineSproutRight}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.researchGrid}>
            {/* Left: What We Offer */}
            <View style={styles.researchItem}>
              <View style={styles.researchCircle}>
                <MaterialCommunityIcons
                  name="book-open-outline"
                  size={64}
                  color="#2E8B2D"
                />
              </View>
              <View style={styles.researchTextCol}>
                <Text style={styles.researchHeading}>What We Offer</Text>
                <View style={styles.checkList}>
                  {WHAT_WE_OFFER.map((text) => (
                    <View key={text} style={styles.checkRow}>
                      <Feather
                        name="check"
                        size={15}
                        color={COLORS.darkGreen}
                        style={styles.checkIcon}
                      />
                      <Text style={styles.checkText}>{text}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Right: Quality & Research */}
            <View style={styles.researchItem}>
              <View style={styles.researchCircle}>
                <MaterialCommunityIcons
                  name="tree"
                  size={68}
                  color="#2E8B2D"
                />
              </View>
              <View style={styles.researchTextCol}>
                <Text style={styles.researchHeading}>Quality &amp; Research</Text>
                <View style={styles.checkList}>
                  {QUALITY_RESEARCH.map((text) => (
                    <View key={text} style={styles.checkRow}>
                      <Feather
                        name="check"
                        size={15}
                        color={COLORS.darkGreen}
                        style={styles.checkIcon}
                      />
                      <Text style={styles.checkText}>{text}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 4-Column Animated Counter Stats */}
      <View
        style={styles.statsSection}
        onLayout={(e) => setStatsSectionY(e.nativeEvent.layout.y)}
      >
        <View style={styles.statsContainer}>
          {STAT_COUNTERS.map((stat, index) => (
            <React.Fragment key={stat.id}>
              <View style={styles.statCol}>
                <View
                  style={[
                    styles.statIconCircle,
                    stat.highlighted && styles.statIconCircleActive,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={stat.icon}
                    size={26}
                    color={stat.highlighted ? COLORS.white : '#2E8B2D'}
                  />
                </View>

                <Text style={styles.statNumber}>
                  {counts[index]}
                  {stat.suffix}
                </Text>

                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
              {index < STAT_COUNTERS.length - 1 && (
                <View style={styles.statDivider} />
              )}
            </React.Fragment>
          ))}
        </View>
      </View>

      {/* Quick Estimate / Get a Free Quote Split Section */}
      <View style={styles.quoteSection}>
        {/* Left Green Farmhouse Photo */}
        <ImageBackground
          source={facilityThumb}
          style={styles.quoteLeftBg}
          resizeMode="cover"
        >
          <View style={styles.quoteGreenOverlay} />
          <View style={styles.quoteLeftContent}>
            <Text style={styles.quoteEyebrow}>QUICK ESTIMATE</Text>
            <Text style={styles.quoteHeading}>
              Get a Free{'\n'}Quote Today
            </Text>
          </View>
        </ImageBackground>

        {/* Right Form Area */}
        <View style={styles.quoteRightArea}>
          <View style={styles.quoteFormGrid}>
            <View style={styles.quoteInputsCol}>
              <TextInput
                style={styles.pillInput}
                placeholder="Your Name"
                placeholderTextColor="#7A867D"
                value={quoteName}
                onChangeText={(text) => {
                  setQuoteSent(false);
                  setQuoteName(text);
                }}
              />
              <TextInput
                style={styles.pillInput}
                placeholder="Your Email"
                placeholderTextColor="#7A867D"
                keyboardType="email-address"
                value={quoteEmail}
                onChangeText={(text) => {
                  setQuoteSent(false);
                  setQuoteEmail(text);
                }}
              />
            </View>

            <TextInput
              style={styles.messageBox}
              placeholder="Write Message"
              placeholderTextColor="#7A867D"
              multiline
              textAlignVertical="top"
              value={quoteMessage}
              onChangeText={(text) => {
                setQuoteSent(false);
                setQuoteMessage(text);
              }}
            />
          </View>

          <View style={styles.quoteSubmitRow}>
            <Pressable style={styles.quoteSubmitBtn} onPress={handleSubmitQuote}>
              <Text style={styles.quoteSubmitText}>
                {quoteSent ? 'Request Sent!' : 'Send Message'}
              </Text>
              <Feather name="arrow-right" size={15} color={COLORS.white} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* Bottom Foliage Footer */}
      <View style={styles.footerStrip}>
        <View style={styles.bgClipLayer} pointerEvents="none">
          <Image source={heroBg} style={styles.bgImage} resizeMode="cover" />
          <View style={styles.footerOverlay} />
        </View>

        <Pressable
          style={styles.scrollTopBtn}
          onPress={onScrollToTop}
          accessibilityLabel="Scroll to top"
        >
          <Feather name="arrow-up" size={16} color={COLORS.darkGreen} />
        </Pressable>

        <FooterSection onSelectNav={onSelectNav} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pageRoot: {
    width: '100%',
    backgroundColor: COLORS.white,
  },
  heroBg: {
    width: '100%',
    minHeight: 330,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 36, 22, 0.62)',
  },
  watermarkWrapper: {
    position: 'absolute',
    right: 40,
    top: 60,
  },
  heroContent: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 24,
    paddingBottom: 64,
    alignItems: 'center',
  },
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  breadcrumbLink: {
    color: '#8CE06C',
    fontSize: 13.5,
    fontWeight: '600',
  },
  breadcrumbCurrent: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 46,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  grassEdgeWrapper: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 32,
  },
  introSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 56,
    paddingBottom: 48,
  },
  introContainer: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 48,
  },
  introTextCol: {
    flex: 1.05,
    gap: 18,
  },
  bodyText: {
    fontSize: 14.5,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  boldText: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  videoCol: {
    flex: 0.95,
  },
  videoCard: {
    width: '100%',
    height: 270,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 56,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5EAE5',
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  videoImage: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(12, 24, 16, 0.16)',
  },
  playCircle: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2E8B2D',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  commitmentSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 40,
    paddingBottom: 96,
    position: 'relative',
    overflow: 'hidden',
  },
  leftSketch: {
    position: 'absolute',
    left: 40,
    bottom: -10,
    opacity: 0.7,
  },
  rightSketch: {
    position: 'absolute',
    right: 40,
    bottom: -10,
    opacity: 0.7,
  },
  commitmentContainer: {
    width: '100%',
    maxWidth: 1020,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    alignItems: 'center',
    zIndex: 2,
  },
  headingWrap: {
    alignItems: 'center',
    marginBottom: 48,
  },
  headingLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  inlineSproutLeft: {
    width: 36,
    height: 36,
    transform: [{ rotate: '-18deg' }],
  },
  inlineSproutRight: {
    width: 36,
    height: 36,
    transform: [{ rotate: '18deg' }],
  },
  commitmentTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0A2512',
    textAlign: 'center',
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  missionVisionRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 56,
  },
  mvCol: {
    flex: 1,
    alignItems: 'center',
    gap: 12,
  },
  mvTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0A2512',
    textAlign: 'center',
  },
  mvText: {
    fontSize: 13.5,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 420,
  },
  researchSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 16,
    paddingBottom: 96,
  },
  researchContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    alignItems: 'center',
  },
  researchGrid: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 48,
  },
  researchItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  researchCircle: {
    width: 152,
    height: 152,
    borderRadius: 76,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#F1F5F1',
  },
  researchTextCol: {
    flex: 1,
  },
  researchHeading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0A2512',
    marginBottom: 14,
  },
  checkList: {
    gap: 10,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkIcon: {
    marginTop: 3,
  },
  checkText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  statsSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 12,
    paddingBottom: 88,
  },
  statsContainer: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  statIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EDF5ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  statIconCircleActive: {
    backgroundColor: '#1B6E1D',
  },
  statNumber: {
    fontSize: 44,
    fontWeight: '800',
    color: '#1D231F',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 92,
    backgroundColor: '#EAEFEA',
  },
  quoteSection: {
    width: '100%',
    flexDirection: 'row',
    minHeight: 330,
  },
  quoteLeftBg: {
    width: '40%',
    minWidth: 320,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  quoteGreenOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(12, 130, 20, 0.72)',
  },
  quoteLeftContent: {
    paddingHorizontal: 56,
    paddingVertical: 48,
    zIndex: 2,
  },
  quoteEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  quoteHeading: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  quoteRightArea: {
    flex: 1,
    backgroundColor: '#F5F6F2',
    paddingHorizontal: 52,
    paddingVertical: 48,
    justifyContent: 'center',
  },
  quoteFormGrid: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'stretch',
  },
  quoteInputsCol: {
    flex: 1,
    gap: 18,
    justifyContent: 'space-between',
  },
  pillInput: {
    backgroundColor: COLORS.white,
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 18,
    fontSize: 14,
    color: COLORS.textPrimary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  messageBox: {
    flex: 1.05,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 18,
    fontSize: 14,
    color: COLORS.textPrimary,
    minHeight: 132,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  quoteSubmitRow: {
    marginTop: 20,
    alignItems: 'flex-start',
  },
  quoteSubmitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E8B2D',
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 999,
    gap: 10,
  },
  quoteSubmitText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  footerStrip: {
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
  footerOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 34, 16, 0.78)',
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
});
