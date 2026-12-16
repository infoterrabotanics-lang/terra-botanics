import React, { ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import {
  PROJECT_FILTERS,
  PROJECT_ITEMS,
  ProjectCategory,
  ProjectItem,
} from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';

const bannerBg = require('../../assets/images/hero-field.jpg');

const PROJECT_IMAGES: Record<ProjectItem['imageKey'], ImageSourcePropType> = {
  potatoes: require('../../assets/images/seedlings-soil.jpg'),
  wheat: require('../../assets/images/project-wheat.jpg'),
  castor: require('../../assets/images/hero-field.jpg'),
  groundnut: require('../../assets/images/farmer-soil.jpg'),
  farmhouse: require('../../assets/images/project-farmhouse.jpg'),
};

const CARD_WIDTH = 340;
const CARD_GAP = 22;
const AUTO_SLIDE_INTERVAL_MS = 3000;

export function ProjectsCarouselSection() {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const cardWidth = compact
    ? Math.max(220, Math.min(300, width - 120))
    : CARD_WIDTH;
  const stepSize = cardWidth + CARD_GAP;
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') {
      return PROJECT_ITEMS;
    }
    return PROJECT_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const scrollToIndex = (index: number) => {
    const safeIndex =
      filteredProjects.length === 0
        ? 0
        : ((index % filteredProjects.length) + filteredProjects.length) %
          filteredProjects.length;
    setActiveIndex(safeIndex);
    scrollRef.current?.scrollTo({
      x: safeIndex * stepSize,
      animated: true,
    });
  };

  // Reset to first card when filter changes
  const handleSelectFilter = (category: ProjectCategory) => {
    setActiveFilter(category);
    setActiveIndex(0);
    scrollRef.current?.scrollTo({ x: 0, animated: true });
  };

  // Automatic sliding timer
  useEffect(() => {
    if (isPaused || filteredProjects.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % filteredProjects.length;
        scrollRef.current?.scrollTo({
          x: next * stepSize,
          animated: true,
        });
        return next;
      });
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, filteredProjects.length, stepSize]);

  return (
    <View style={styles.sectionWrapper}>
      {/* Upper Dark Crop-Rows Banner */}
      <ImageBackground
        source={bannerBg}
        style={[styles.bannerBg, compact && styles.bannerBgCompact]}
        resizeMode="cover"
      >
        <View style={styles.bannerOverlay} />

        <View
          style={[styles.headerContainer, compact && styles.headerContainerCompact]}
        >
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>OUR PROJECTS</Text>
            <Text style={[styles.heading, compact && styles.headingCompact]}>
              Worked We Have Done
            </Text>
          </View>

          {/* Category Filter Pills */}
          <View style={styles.filterRow}>
            {PROJECT_FILTERS.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => handleSelectFilter(filter)}
                  style={[
                    styles.filterPill,
                    isActive && styles.filterPillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ImageBackground>

      {/* Overlapping Auto-Sliding Carousel */}
      <View
        style={[styles.carouselOuter, compact && styles.carouselOuterCompact]}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.carouselTrack,
            compact && styles.carouselTrackCompact,
          ]}
          scrollEventThrottle={16}
        >
          {filteredProjects.map((item) => (
            <Pressable
              key={item.id}
              style={[
                styles.projectCard,
                compact && styles.projectCardCompact,
                { width: cardWidth },
              ]}
              onPress={() => setIsPaused((prev) => !prev)}
            >
              <Image
                source={PROJECT_IMAGES[item.imageKey]}
                style={styles.projectImage}
                resizeMode="cover"
              />
            </Pressable>
          ))}
        </ScrollView>

        {/* Left White Arrow */}
        <Pressable
          style={[styles.arrowBtn, styles.arrowLeft, compact && styles.arrowLeftCompact]}
          onPress={() => scrollToIndex(activeIndex - 1)}
          accessibilityLabel="Previous project"
        >
          <Feather name="chevron-left" size={18} color={COLORS.darkGreen} />
        </Pressable>

        {/* Right Green Arrow */}
        <Pressable
          style={[
            styles.arrowBtn,
            styles.arrowRight,
            compact && styles.arrowRightCompact,
          ]}
          onPress={() => scrollToIndex(activeIndex + 1)}
          accessibilityLabel="Next project"
        >
          <Feather name="chevron-right" size={18} color={COLORS.white} />
        </Pressable>
      </View>

      {/* Lower White Transition */}
      <View
        style={[styles.lowerWhiteArea, compact && styles.lowerWhiteAreaCompact]}
      />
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
    height: 310,
    justifyContent: 'center',
    position: 'relative',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(20, 26, 18, 0.62)',
  },
  headerContainer: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingBottom: 60,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 24,
    zIndex: 2,
  },
  titleBlock: {
    gap: 8,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4CA63E',
    letterSpacing: 1.4,
  },
  heading: {
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -0.5,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  filterPill: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
  },
  filterPillActive: {
    backgroundColor: '#2E8B2D',
  },
  filterText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  filterTextActive: {
    color: COLORS.white,
  },
  carouselOuter: {
    width: '100%',
    marginTop: -108,
    position: 'relative',
    zIndex: 10,
  },
  carouselTrack: {
    paddingHorizontal: 40,
    gap: CARD_GAP,
    alignItems: 'center',
  },
  projectCard: {
    width: CARD_WIDTH,
    height: 215,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#E5EAE5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
  },
  projectImage: {
    width: '100%',
    height: '100%',
  },
  arrowBtn: {
    position: 'absolute',
    top: '50%',
    marginTop: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
  },
  arrowLeft: {
    left: 24,
    backgroundColor: COLORS.white,
  },
  arrowRight: {
    right: 24,
    backgroundColor: '#2E8B2D',
  },
  lowerWhiteArea: {
    width: '100%',
    backgroundColor: COLORS.white,
    height: 44,
  },
  bannerBgCompact: {
    height: 240,
  },
  headerContainerCompact: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 16,
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  headingCompact: {
    fontSize: 26,
  },
  carouselOuterCompact: {
    marginTop: -80,
  },
  carouselTrackCompact: {
    paddingHorizontal: 20,
  },
  projectCardCompact: {
    height: 195,
    borderRadius: 20,
  },
  arrowLeftCompact: {
    left: 8,
  },
  arrowRightCompact: {
    right: 8,
  },
  lowerWhiteAreaCompact: {
    height: 24,
  },
});
