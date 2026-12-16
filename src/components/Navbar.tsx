import React, { useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';

const brandLogo = require('../../assets/logo-brand.png');

interface NavbarProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  sticky?: boolean;
  inline?: boolean;
}

export function Navbar({
  activeNavId,
  onSelectNav,
  sticky = false,
  inline = false,
}: NavbarProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const [menuOpen, setMenuOpen] = useState(false);

  if (compact) {
    return (
      <View style={[styles.compactWrapper, sticky && styles.compactWrapperSticky]}>
        <View style={styles.compactInner}>
          <Pressable
            style={styles.compactLogoRow}
            onPress={() => onSelectNav('home')}
          >
            <Image
              source={brandLogo}
              style={styles.logoMarkCompact}
              resizeMode="contain"
            />
            <View style={styles.logoTextGroup}>
              <Text style={styles.logoTitle}>TERRABOTANICS</Text>
              <Text style={styles.logoSubtitle}>ORGANIC FERTILIZER</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.compactMenuBtn}
            onPress={() => setMenuOpen((prev) => !prev)}
            accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <Feather
              name={menuOpen ? 'x' : 'menu'}
              size={26}
              color={COLORS.primaryGreen}
            />
          </Pressable>
        </View>

        {menuOpen ? (
          <View style={styles.compactMenuPanel}>
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <Pressable
                  key={item.id}
                  style={styles.compactMenuItem}
                  onPress={() => {
                    setMenuOpen(false);
                    onSelectNav(item.id);
                  }}
                >
                  <MaterialCommunityIcons
                    name="sprout-outline"
                    size={18}
                    color={isActive ? COLORS.primaryGreen : COLORS.textMuted}
                  />
                  <Text
                    style={[styles.navLabel, isActive && styles.navLabelActive]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  }

  if (inline) {
    return (
      <View style={styles.inlineWrapper}>
        <View style={styles.inlineInner}>
          <Pressable
            style={styles.inlineLogoRow}
            onPress={() => onSelectNav('home')}
          >
            <Image
              source={brandLogo}
              style={styles.logoMarkInline}
              resizeMode="contain"
            />
            <View style={styles.logoTextGroup}>
              <Text style={styles.logoTitle}>TERRABOTANICS</Text>
              <Text style={styles.logoSubtitle}>ORGANIC FERTILIZER</Text>
            </View>
          </Pressable>

          <View style={styles.inlineNavRow}>
            {NAV_ITEMS.map((item, index) => {
              const isActive = item.id === activeNavId;
              return (
                <React.Fragment key={item.id}>
                  <Pressable
                    style={styles.navItem}
                    onPress={() => onSelectNav(item.id)}
                  >
                    <MaterialCommunityIcons
                      name="sprout-outline"
                      size={17}
                      color={isActive ? COLORS.primaryGreen : COLORS.textMuted}
                    />
                    <Text
                      style={[
                        styles.navLabel,
                        isActive && styles.navLabelActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                  {index < NAV_ITEMS.length - 1 && (
                    <View style={styles.diamondSeparator} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>
      </View>
    );
  }

  if (sticky) {
    return (
      <View style={styles.stickyWrapper}>
        <View style={styles.stickyInner}>
          <Pressable
            style={styles.stickyLogoRow}
            onPress={() => onSelectNav('home')}
          >
            <Image
              source={brandLogo}
              style={styles.logoMarkSticky}
              resizeMode="contain"
            />
            <View style={styles.logoTextGroup}>
              <Text style={styles.logoTitle}>TERRABOTANICS</Text>
              <Text style={styles.logoSubtitle}>ORGANIC FERTILIZER</Text>
            </View>
          </Pressable>

          <View style={styles.stickyNavRow}>
            {NAV_ITEMS.map((item, index) => {
              const isActive = item.id === activeNavId;
              return (
                <React.Fragment key={item.id}>
                  <Pressable
                    style={styles.navItem}
                    onPress={() => onSelectNav(item.id)}
                  >
                    <MaterialCommunityIcons
                      name="sprout-outline"
                      size={16}
                      color={isActive ? COLORS.primaryGreen : COLORS.textMuted}
                    />
                    <Text
                      style={[
                        styles.navLabel,
                        isActive && styles.navLabelActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                  {index < NAV_ITEMS.length - 1 && (
                    <View style={styles.diamondSeparator} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      {/* Top Announcement & Social Bar */}
      <View style={styles.topBarContainer}>
        <View style={styles.topBarInner}>
          <View style={styles.welcomeRibbon}>
            <Text style={styles.welcomeText}>Welcome to Terrabotanics!</Text>
          </View>
          <View style={styles.socialRibbon}>
            <Pressable
              style={styles.socialBtn}
              accessibilityLabel="Facebook"
              onPress={() => Linking.openURL(SOCIAL_LINKS.facebook)}
            >
              <FontAwesome5 name="facebook-f" size={12} color={COLORS.white} />
            </Pressable>
            <View style={styles.socialDivider} />
            <Pressable
              style={styles.socialBtn}
              accessibilityLabel="Instagram"
              onPress={() => Linking.openURL(SOCIAL_LINKS.instagram)}
            >
              <FontAwesome5 name="instagram" size={13} color={COLORS.white} />
            </Pressable>
            <View style={styles.socialDivider} />
            <Pressable
              style={styles.socialBtn}
              accessibilityLabel="YouTube"
              onPress={() => Linking.openURL(SOCIAL_LINKS.youtube)}
            >
              <FontAwesome5 name="youtube" size={13} color={COLORS.white} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* Main Navigation Row */}
      <View style={styles.navRow}>
        {/* Brand Logo Card */}
        <Pressable style={styles.logoCard} onPress={() => onSelectNav('home')}>
          <Image
            source={brandLogo}
            style={styles.logoMarkDesktop}
            resizeMode="contain"
          />
          <View style={styles.logoTextGroup}>
            <Text style={styles.logoTitle}>TERRABOTANICS</Text>
            <Text style={styles.logoSubtitle}>ORGANIC FERTILIZER</Text>
          </View>
        </Pressable>

        {/* Pill Navigation Menu */}
        <View style={styles.navPill}>
          {NAV_ITEMS.map((item, index) => {
            const isActive = item.id === activeNavId;
            return (
              <React.Fragment key={item.id}>
                <Pressable
                  style={styles.navItem}
                  onPress={() => onSelectNav(item.id)}
                >
                  <MaterialCommunityIcons
                    name="sprout-outline"
                    size={17}
                    color={isActive ? COLORS.primaryGreen : COLORS.textMuted}
                  />
                  <Text
                    style={[
                      styles.navLabel,
                      isActive && styles.navLabelActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
                {index < NAV_ITEMS.length - 1 && (
                  <View style={styles.diamondSeparator} />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoMarkCompact: {
    width: 69,
    height: 44,
  },
  logoMarkInline: {
    width: 82,
    height: 52,
  },
  logoMarkSticky: {
    width: 66,
    height: 42,
  },
  logoMarkDesktop: {
    width: 85,
    height: 54,
  },
  compactWrapper: {
    width: '100%',
    backgroundColor: COLORS.white,
    zIndex: 30,
  },
  compactWrapperSticky: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  compactInner: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  compactLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  compactMenuBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primaryGreen,
  },
  compactMenuPanel: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#EDF1ED',
    paddingHorizontal: 18,
    paddingVertical: 4,
  },
  compactMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  stickyWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    zIndex: 100,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  stickyInner: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  inlineWrapper: {
    width: '100%',
    backgroundColor: COLORS.white,
    zIndex: 20,
    alignItems: 'center',
  },
  inlineInner: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    flexWrap: 'wrap',
  },
  inlineLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  inlineNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    flexWrap: 'wrap',
  },
  stickyLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stickyNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  wrapper: {
    width: '100%',
    zIndex: 20,
    alignItems: 'center',
  },
  topBarContainer: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    alignItems: 'flex-end',
  },
  topBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  welcomeRibbon: {
    backgroundColor: '#2B6E29',
    paddingHorizontal: 38,
    paddingVertical: 9,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  welcomeText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '600',
  },
  socialRibbon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2B6E29',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  socialBtn: {
    paddingHorizontal: 11,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialDivider: {
    width: 1,
    height: 13,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  navRow: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 18,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  logoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  logoTextGroup: {
    alignItems: 'center',
  },
  logoTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#1E3A5F',
    letterSpacing: 0.5,
  },
  logoSubtitle: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.primaryGreen,
    letterSpacing: 1.3,
  },
  navPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 40,
    paddingVertical: 20,
    gap: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  navLabelActive: {
    color: COLORS.primaryGreen,
  },
  diamondSeparator: {
    width: 5,
    height: 5,
    backgroundColor: COLORS.primaryGreen,
    transform: [{ rotate: '45deg' }],
    opacity: 0.8,
  },
});
