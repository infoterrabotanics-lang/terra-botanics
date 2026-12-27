import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  Linking,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import {
  BotanicalBranchSketch,
  BrandMarkG,
  FarmerAvatarSvg,
  GrassEdgeSvg,
  LeafPatternBackground,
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

const YOUTUBE_EMBED_URL =
  'https://www.youtube.com/embed/NSkeAuMnTNI?si=aKBw2V7HtE-ChE_T';
const YOUTUBE_WATCH_URL = 'https://www.youtube.com/watch?v=NSkeAuMnTNI';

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

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  location: string;
  role: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't2',
    quote:
      '“Bundi ke Dhabhai Krishi Farm se liya gaya PROM aur Neem Cake use karne ke baad gehu aur sarso ki fasal me jadon ka vikas aur mitti ki nami dono behtar hui hai.”',
    name: 'Rameshwar Gurjar',
    location: 'Bundi, Rajasthan',
    role: 'Wheat & Mustard Farmer',
  },
  {
    id: 't3',
    quote:
      '“Our nursery shifted to Terrabotanics Bio-Enriched Compost last season. Seed germination is faster, foliage stays deep green, and customers notice healthier root balls.”',
    name: 'Devendra Rathore',
    location: 'Kota, Rajasthan',
    role: 'Commercial Nursery Owner',
  },
  {
    id: 't4',
    quote:
      '“Jaipur ke bagiche me organic manure use karte hain. Phoolon ka size aur rang pehle se kaafi behtar hua hai. Mitti bhi ab sakht nahi hoti.”',
    name: 'Suresh Choudhary',
    location: 'Jaipur, Rajasthan',
    role: 'Floriculture Grower',
  },
  {
    id: 't5',
    quote:
      '“Sri Ganganagar me kinnow ke baag me LFOM aur Neem Cake diya. Phal ka size bada hua aur patton par keede kam lage. Agli season bhi yahi order karunga.”',
    name: 'Balwant Singh Brar',
    location: 'Sri Ganganagar, Rajasthan',
    role: 'Kinnow Orchard Owner',
  },
  {
    id: 't6',
    quote:
      '“Jodhpur ki retili mitti me bajra aur jeera me kaafi farak dikha. Terrabotanics ka compost aur bio-fertilizer dono mitti ki takat badhate hain.”',
    name: 'Kailash Vishnoi',
    location: 'Jodhpur, Rajasthan',
    role: 'Bajra & Cumin Farmer',
  },
  {
    id: 't7',
    quote:
      '“Alwar me sarson aur chana ki kheti karte hain. Neem Cake lagane ke baad fasal swasth rahi aur pagdandi wale keede nahi lage. Paisa vasool product hai.”',
    name: 'Mahesh Chand Yadav',
    location: 'Alwar, Rajasthan',
    role: 'Mustard & Gram Farmer',
  },
];

export function AboutUsPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
  scrollY,
  viewportHeight,
}: AboutUsPageProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    STAT_COUNTERS.map(() => 0)
  );
  const [statsSectionY, setStatsSectionY] = useState<number | null>(null);
  const hasAnimatedRef = useRef(false);
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteMessage, setQuoteMessage] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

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

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const handleOpenVideo = () => {
    if (Platform.OS === 'web') {
      setVideoModalOpen(true);
      return;
    }
    Linking.openURL(YOUTUBE_WATCH_URL);
  };

  const activeTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <View style={styles.pageRoot}>
      {/* Hero Banner */}
      <ImageBackground
        source={heroBg}
        style={[styles.heroBg, compact && styles.heroBgCompact]}
        resizeMode="cover"
      >
        <View style={styles.heroOverlay} />
        {!compact ? (
          <View style={styles.watermarkWrapper} pointerEvents="none">
            <BrandMarkG size={340} opacity={0.32} />
          </View>
        ) : null}

        <Navbar activeNavId={activeNavId} onSelectNav={onSelectNav} />

        <View style={[styles.heroContent, compact && styles.heroContentCompact]}>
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

          <Text style={[styles.heroTitle, compact && styles.heroTitleCompact]}>
            About Terrabotanics
          </Text>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </ImageBackground>

      {/* Top 2-Column Story + Video Card */}
      <View style={[styles.introSection, compact && styles.introSectionCompact]}>
        <View style={[styles.introContainer, compact && styles.introContainerCompact]}>
          <View style={styles.introTextCol}>
            <Text style={styles.bodyText}>
              <Text style={styles.boldText}>Dhartika</Text>, the flagship
              organic manure and soil nutrition product line of{' '}
              <Text style={styles.boldText}>Terrabotanics Enterprises</Text>,
              focuses on replacing harsh chemical inputs with living,
              nutrient-dense organic fertilizers that rebuild soil structure
              and restore ecological balance. Guided by a farmer-first mindset,
              we offer a comprehensive portfolio of biological and organic
              inputs—including Vermicompost, Neem Cake Manure, Castorseed Cake,
              PROM (Phosphate Rich Organic Manure), City Compost, Bio-Enriched
              Organic Manure, and microbial bio-fertilizers such as
              Azospirillum and Azotobacter—tailored to support Indian crops and
              long-term land health.
            </Text>

            <Text style={styles.bodyText}>
              At the core of our production is vermicomposting—a natural,
              earthworm-driven biological process that transforms agricultural
              and livestock waste into humus-rich, microbially active compost.
              Unlike synthetic fertilizers that deliver short-term nutrient
              spikes while depleting soil life over time, Dhartika organic
              manures and living bio-fertilizers enrich the soil microbiome,
              improve water-holding capacity, enhance aeration, and release
              essential macro- and micronutrients slowly and steadily
              throughout the crop cycle.
            </Text>

            <Text style={styles.bodyText}>
              In practical field use, Dhartika products work together to restore
              soil organic carbon, balance soil pH, and reverse the hardening
              caused by prolonged chemical usage. While Vermicompost, City
              Compost, and Bio-Enriched Organic Manure build deep humus and
              supply bio-available NPK alongside humic acids, PROM delivers
              natural phosphorus enrichment, and Neem Cake and Castorseed Cake
              provide slow-release organic nitrogen along with natural root
              resilience against soil-borne pests and nematodes. Complementing
              these organic bases, living microbial inoculants like
              Azospirillum and Azotobacter fix atmospheric nitrogen naturally
              around the root zone, stimulating vigorous root development,
              flowering, and nutrient uptake across cereals, pulses,
              vegetables, orchards, nurseries, and home gardens.
            </Text>

            <Text style={styles.bodyText}>
              Through circular waste-to-wealth production—converting
              agricultural, livestock, and biodegradable municipal residues into
              high-value farm nutrition—Terrabotanics Enterprises, through its
              Dhartika range, is committed to advancing sustainable farming,
              helping farmers reduce synthetic fertilizer dependency, cultivate
              climate-resilient soils, and pass healthier, more fertile farmland
              on to future generations.
            </Text>
          </View>

          <View style={[styles.videoCol, compact && styles.videoColCompact]}>
            <Pressable
              style={[styles.videoCard, compact && styles.videoCardCompact]}
              onPress={handleOpenVideo}
              accessibilityLabel="Play facility overview video"
            >
              <Image
                source={facilityThumb}
                style={styles.videoImage}
                resizeMode="cover"
              />
              <View style={styles.videoOverlay} />
              <View style={styles.playCircle}>
                <Feather name="play" size={22} color={COLORS.white} />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Our Commitment to Sustainable Agriculture + Mission & Vision */}
      <View style={[styles.commitmentSection, compact && styles.commitmentSectionCompact]}>
        {/* Subtle Botanical Sketches on Left & Right */}
        {!compact ? (
          <View style={styles.leftSketch} pointerEvents="none">
            <BotanicalBranchSketch />
          </View>
        ) : null}
        {!compact ? (
          <View style={styles.rightSketch} pointerEvents="none">
            <BotanicalBranchSketch flip />
          </View>
        ) : null}

        <View style={[styles.commitmentContainer, compact && styles.commitmentContainerCompact]}>
          {/* Centered Heading flanked by Sprout Graphics */}
          <View style={[styles.headingWrap, compact && styles.headingWrapCompact]}>
            <View style={styles.headingLineRow}>
              <Image
                source={sproutImg}
                style={[styles.inlineSproutLeft, compact && styles.inlineSproutCompact]}
                resizeMode="contain"
              />
              <Text style={[styles.commitmentTitle, compact && styles.commitmentTitleCompact]}>
                Our Commitment to Sustainable
              </Text>
            </View>
            <View style={styles.headingLineRow}>
              <Text style={[styles.commitmentTitle, compact && styles.commitmentTitleCompact]}>
                Agriculture
              </Text>
              <Image
                source={sproutImg}
                style={[styles.inlineSproutRight, compact && styles.inlineSproutCompact]}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Mission & Vision 2-Column Grid */}
          <View style={[styles.missionVisionRow, compact && styles.missionVisionRowCompact]}>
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
      <View style={[styles.researchSection, compact && styles.researchSectionCompact]}>
        <View style={[styles.researchContainer, compact && styles.researchContainerCompact]}>
          <View style={[styles.headingWrap, compact && styles.headingWrapCompact]}>
            <View style={styles.headingLineRow}>
              <Image
                source={sproutImg}
                style={[styles.inlineSproutLeft, compact && styles.inlineSproutCompact]}
                resizeMode="contain"
              />
              <Text style={[styles.commitmentTitle, compact && styles.commitmentTitleCompact]}>
                Premium Organic Solutions Backed by
              </Text>
            </View>
            <View style={styles.headingLineRow}>
              <Text style={[styles.commitmentTitle, compact && styles.commitmentTitleCompact]}>
                Research
              </Text>
              <Image
                source={sproutImg}
                style={[styles.inlineSproutRight, compact && styles.inlineSproutCompact]}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={[styles.researchGrid, compact && styles.researchGridCompact]}>
            {/* Left: What We Offer */}
            <View style={[styles.researchItem, compact && styles.researchItemCompact]}>
              <View style={[styles.researchCircle, compact && styles.researchCircleCompact]}>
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
            <View style={[styles.researchItem, compact && styles.researchItemCompact]}>
              <View style={[styles.researchCircle, compact && styles.researchCircleCompact]}>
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
        style={[styles.statsSection, compact && styles.statsSectionCompact]}
        onLayout={(e) => setStatsSectionY(e.nativeEvent.layout.y)}
      >
        <View style={[styles.statsContainer, compact && styles.statsContainerCompact]}>
          {STAT_COUNTERS.map((stat, index) => (
            <React.Fragment key={stat.id}>
              <View style={[styles.statCol, compact && styles.statColCompact]}>
                <View
                  style={[
                    styles.statIconCircle,
                    compact && styles.statIconCircleCompact,
                    stat.highlighted && styles.statIconCircleActive,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={stat.icon}
                    size={26}
                    color={stat.highlighted ? COLORS.white : '#2E8B2D'}
                  />
                </View>

                <Text style={[styles.statNumber, compact && styles.statNumberCompact]}>
                  {counts[index]}
                  {stat.suffix}
                </Text>

                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
              {index < STAT_COUNTERS.length - 1 ? (
                <View style={[styles.statDivider, compact && styles.statDividerCompact]} />
              ) : null}
            </React.Fragment>
          ))}
        </View>
      </View>

      {/* Quick Estimate / Get a Free Quote Split Section */}
      <View style={[styles.quoteSection, compact && styles.quoteSectionCompact]}>
        {/* Left Green Farmhouse Photo */}
        <View style={[styles.quoteLeftBg, compact && styles.quoteLeftBgCompact]}>
          <Image
            source={facilityThumb}
            style={styles.quoteBgImage}
            resizeMode="cover"
          />
          <View style={styles.quoteGreenOverlay} />
          <View style={[styles.quoteLeftContent, compact && styles.quoteLeftContentCompact]}>
            <Text style={styles.quoteEyebrow}>QUICK ESTIMATE</Text>
            <Text style={[styles.quoteHeading, compact && styles.quoteHeadingCompact]}>
              Get a Free{'\n'}Quote Today
            </Text>
          </View>
        </View>

        {/* Right Form Area with Subtle Leaf Pattern Background */}
        <View style={[styles.quoteRightArea, compact && styles.quoteRightAreaCompact]}>
          <View style={styles.quoteLeafBg} pointerEvents="none">
            <LeafPatternBackground />
          </View>

          <View style={[styles.quoteFormGrid, compact && styles.quoteFormGridCompact]}>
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

      {/* Client Testimonials Section with Botanical Leaf Background */}
      <View style={[styles.testimonialSection, compact && styles.testimonialSectionCompact]}>
        {!compact ? (
          <View style={styles.testimonialLeftSketch} pointerEvents="none">
            <BotanicalBranchSketch />
          </View>
        ) : null}
        {!compact ? (
          <View style={styles.testimonialRightSketch} pointerEvents="none">
            <BotanicalBranchSketch flip />
          </View>
        ) : null}

        <View style={[styles.testimonialContainer, compact && styles.testimonialContainerCompact]}>
          <Text style={styles.testimonialEyebrow}>CARE FEATURES</Text>
          <Text style={[styles.testimonialHeading, compact && styles.testimonialHeadingCompact]}>
            What Client say?
          </Text>

          <View style={[styles.testimonialCarouselRow, compact && styles.testimonialCarouselRowCompact]}>
            <Pressable
              style={[styles.testimonialArrowBtn, compact && styles.testimonialArrowBtnCompact]}
              onPress={handlePrevTestimonial}
              accessibilityLabel="Previous testimonial"
            >
              <Feather name="chevron-left" size={20} color="#4B5563" />
            </Pressable>

            <View style={[styles.testimonialCard, compact && styles.testimonialCardCompact]}>
              <View style={styles.testimonialAvatarWrap}>
                <FarmerAvatarSvg size={64} />
              </View>

              <Text style={[styles.testimonialQuote, compact && styles.testimonialQuoteCompact]}>
                {activeTestimonial.quote}
              </Text>

              <Text style={styles.testimonialAuthor}>
                {activeTestimonial.name} – {activeTestimonial.location}
              </Text>
              <Text style={styles.testimonialRole}>
                {activeTestimonial.role}
              </Text>
            </View>

            <Pressable
              style={[styles.testimonialArrowBtn, compact && styles.testimonialArrowBtnCompact]}
              onPress={handleNextTestimonial}
              accessibilityLabel="Next testimonial"
            >
              <Feather name="chevron-right" size={20} color="#4B5563" />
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
          style={[styles.scrollTopBtn, compact && styles.scrollTopBtnCompact]}
          onPress={onScrollToTop}
          accessibilityLabel="Scroll to top"
        >
          <Feather name="arrow-up" size={16} color={COLORS.darkGreen} />
        </Pressable>

        <FooterSection onSelectNav={onSelectNav} />
      </View>

      {/* YouTube Video Lightbox Modal */}
      <Modal
        visible={videoModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setVideoModalOpen(false)}
      >
        <Pressable
          style={styles.videoModalBackdrop}
          onPress={() => setVideoModalOpen(false)}
        >
          <Pressable
            style={styles.videoModalBox}
            onPress={(e) => e.stopPropagation()}
          >
            <Pressable
              style={styles.videoModalCloseBtn}
              onPress={() => setVideoModalOpen(false)}
              accessibilityLabel="Close video"
            >
              <Feather name="x" size={18} color="#111827" />
            </Pressable>

            {Platform.OS === 'web'
              ? React.createElement('iframe', {
                  width: '560',
                  height: '315',
                  src: `${YOUTUBE_EMBED_URL}&autoplay=1`,
                  title: 'YouTube video player',
                  frameBorder: '0',
                  allow:
                    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
                  referrerPolicy: 'strict-origin-when-cross-origin',
                  allowFullScreen: true,
                  style: {
                    width: '100%',
                    height: '100%',
                    border: 0,
                    display: 'block',
                  },
                })
              : null}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  pageRoot: {
    width: '100%',
    backgroundColor: COLORS.white,
    overflow: 'hidden',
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
    overflow: 'hidden',
  },
  quoteLeftBg: {
    width: '40%',
    minWidth: 320,
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  quoteBgImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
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
    position: 'relative',
    overflow: 'hidden',
  },
  quoteLeafBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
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
  testimonialSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 84,
    paddingBottom: 92,
    position: 'relative',
    overflow: 'hidden',
  },
  testimonialLeftSketch: {
    position: 'absolute',
    left: 44,
    top: 36,
    opacity: 0.75,
  },
  testimonialRightSketch: {
    position: 'absolute',
    right: 44,
    top: 36,
    opacity: 0.75,
  },
  testimonialContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    alignItems: 'center',
    zIndex: 2,
  },
  testimonialEyebrow: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2E8B2D',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  testimonialHeading: {
    fontSize: 40,
    fontWeight: '800',
    color: '#0A2512',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 56,
  },
  testimonialCarouselRow: {
    width: '100%',
    maxWidth: 920,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  testimonialArrowBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  testimonialCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingTop: 46,
    paddingBottom: 38,
    paddingHorizontal: 48,
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 28,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F1F4F1',
  },
  testimonialAvatarWrap: {
    position: 'absolute',
    top: -32,
    alignSelf: 'center',
    borderRadius: 16,
    shadowColor: '#0F2E1A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  testimonialQuote: {
    fontSize: 15,
    lineHeight: 26,
    fontStyle: 'italic',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 24,
  },
  testimonialAuthor: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0A2512',
    textAlign: 'center',
    marginBottom: 4,
  },
  testimonialRole: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
  },
  footerStrip: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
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
  videoModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  videoModalBox: {
    width: '100%',
    maxWidth: 920,
    aspectRatio: 16 / 9,
    backgroundColor: '#000000',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.45,
    shadowRadius: 32,
    elevation: 12,
  },
  videoModalCloseBtn: {
    position: 'absolute',
    top: -32,
    right: 0,
    width: 30,
    height: 30,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  heroBgCompact: {
    minHeight: 250,
  },
  heroContentCompact: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 46,
  },
  heroTitleCompact: {
    fontSize: 30,
  },
  introSectionCompact: {
    paddingTop: 36,
    paddingBottom: 32,
  },
  introContainerCompact: {
    flexDirection: 'column',
    gap: 28,
    paddingHorizontal: 20,
  },
  videoColCompact: {
    flex: undefined,
    width: '100%',
  },
  videoCardCompact: {
    height: 220,
    borderBottomRightRadius: 40,
  },
  commitmentSectionCompact: {
    paddingTop: 28,
    paddingBottom: 56,
  },
  commitmentContainerCompact: {
    paddingHorizontal: 20,
  },
  headingWrapCompact: {
    marginBottom: 32,
  },
  inlineSproutCompact: {
    width: 24,
    height: 24,
  },
  commitmentTitleCompact: {
    fontSize: 24,
    lineHeight: 32,
  },
  missionVisionRowCompact: {
    flexDirection: 'column',
    gap: 32,
  },
  researchSectionCompact: {
    paddingBottom: 56,
  },
  researchContainerCompact: {
    paddingHorizontal: 20,
  },
  researchGridCompact: {
    flexDirection: 'column',
    gap: 32,
  },
  researchItemCompact: {
    flex: undefined,
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 18,
  },
  researchCircleCompact: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  statsSectionCompact: {
    paddingBottom: 56,
  },
  statsContainerCompact: {
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 20,
    rowGap: 28,
  },
  statColCompact: {
    flex: undefined,
    width: '48%',
    minWidth: 0,
    paddingHorizontal: 6,
  },
  statIconCircleCompact: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginBottom: 12,
  },
  statNumberCompact: {
    fontSize: 34,
  },
  statDividerCompact: {
    display: 'none',
  },
  quoteSectionCompact: {
    flexDirection: 'column',
    minHeight: 0,
  },
  quoteLeftBgCompact: {
    width: '100%',
    minWidth: 0,
    minHeight: 220,
  },
  quoteLeftContentCompact: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  quoteHeadingCompact: {
    fontSize: 28,
    lineHeight: 36,
  },
  quoteRightAreaCompact: {
    paddingHorizontal: 20,
    paddingVertical: 36,
  },
  quoteFormGridCompact: {
    flexDirection: 'column',
    gap: 16,
  },
  testimonialSectionCompact: {
    paddingTop: 48,
    paddingBottom: 56,
  },
  testimonialContainerCompact: {
    paddingHorizontal: 20,
  },
  testimonialHeadingCompact: {
    fontSize: 28,
    marginBottom: 40,
  },
  testimonialCarouselRowCompact: {
    gap: 6,
  },
  testimonialArrowBtnCompact: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  testimonialCardCompact: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  testimonialQuoteCompact: {
    fontSize: 14,
    lineHeight: 24,
  },
  scrollTopBtnCompact: {
    right: 16,
    bottom: 20,
  },
});
