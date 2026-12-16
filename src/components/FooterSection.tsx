import React from 'react';
import { Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { SOCIAL_LINKS } from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';

interface FooterSectionProps {
  onSelectNav: (id: string) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'All Products' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

const SOLUTIONS_LINKS = [
  'Leadership',
  'Terms & Condition',
  'Privacy Policy',
  'Licenses',
  'Organic Fertilizer',
];

export function FooterSection({ onSelectNav }: FooterSectionProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;

  return (
    <View style={styles.footerOuter}>
      {/* 4-Column Footer Grid */}
      <View style={[styles.columnsContainer, compact && styles.columnsContainerCompact]}>
        {/* Column 1: About us */}
        <View style={[styles.colWide, compact && styles.colCompact]}>
          <Text style={styles.colHeading}>About us</Text>
          <Text style={styles.aboutText}>
            Delivering pure organic manure, soil conditioners, and natural crop
            nutrition from Bundi, Rajasthan to help farmers build lasting soil
            fertility.
          </Text>
          <View style={styles.socialRow}>
            <Pressable
              style={styles.socialIcon}
              accessibilityLabel="Facebook"
              onPress={() => Linking.openURL(SOCIAL_LINKS.facebook)}
            >
              <FontAwesome5 name="facebook" size={16} color={COLORS.white} />
            </Pressable>
            <Pressable
              style={styles.socialIcon}
              accessibilityLabel="YouTube"
              onPress={() => Linking.openURL(SOCIAL_LINKS.youtube)}
            >
              <FontAwesome5 name="youtube" size={16} color={COLORS.white} />
            </Pressable>
            <Pressable
              style={styles.socialIcon}
              accessibilityLabel="Instagram"
              onPress={() => Linking.openURL(SOCIAL_LINKS.instagram)}
            >
              <FontAwesome5 name="instagram" size={16} color={COLORS.white} />
            </Pressable>
          </View>
        </View>

        {/* Column 2: Quick Link */}
        <View style={[styles.colNarrow, compact && styles.colCompact]}>
          <Text style={styles.colHeading}>Quick Link</Text>
          <View style={styles.linksList}>
            {QUICK_LINKS.map((link) => (
              <Pressable
                key={link.id}
                onPress={() => onSelectNav(link.id)}
                style={styles.linkItem}
              >
                <Text style={styles.linkText}>{link.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Column 3: Contact Info */}
        <View style={[styles.colWide, compact && styles.colCompact]}>
          <Text style={styles.colHeading}>Contact Info</Text>
          <View style={styles.contactList}>
            <Text style={styles.addressGreen}>
              Address: A-7 Kesari Singh nagar behind the govt.college bundi ( raj)
            </Text>
            <Text style={styles.contactText}>
              Email: infoterrrabotanics@gmail.com
            </Text>
            <Text style={styles.contactText}>
              Phone: +91 9887788098 / +91 8890199818
            </Text>
            <Text style={styles.contactText}>
              Farm Address: Dhabhai krishi Farm gram. Bambori bundi ( raj )
            </Text>
            <Text style={styles.contactText}>Mon – Sat: 8AM to 6PM</Text>
          </View>
        </View>

        {/* Column 4: Solutions */}
        <View style={[styles.colNarrow, compact && styles.colCompact]}>
          <Text style={styles.colHeading}>Solutions</Text>
          <View style={styles.linksList}>
            {SOLUTIONS_LINKS.map((label) => (
              <Pressable key={label} style={styles.linkItem}>
                <Text style={styles.linkText}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>

      {/* Bottom Wooden-Toned Copyright Strip */}
      <View style={styles.copyrightBar}>
        <View style={styles.copyrightInner}>
          <View style={styles.copyrightLine} />
          <Text style={styles.copyrightText}>
            © 2026 <Text style={styles.copyrightBold}>Terrabotanics</Text>. All
            rights reserved
          </Text>
          <View style={styles.copyrightLine} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerOuter: {
    width: '100%',
    zIndex: 2,
  },
  columnsContainer: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 56,
    paddingBottom: 64,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 36,
  },
  colWide: {
    flex: 1.3,
    minWidth: 230,
  },
  colNarrow: {
    flex: 0.9,
    minWidth: 150,
  },
  colHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.white,
    textDecorationLine: 'underline',
    marginBottom: 20,
  },
  columnsContainerCompact: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 44,
    gap: 32,
  },
  colCompact: {
    flex: undefined,
    width: '100%',
    minWidth: 0,
  },
  aboutText: {
    fontSize: 13.5,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.88)',
    marginBottom: 22,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  socialIcon: {
    padding: 4,
  },
  linksList: {
    gap: 11,
  },
  linkItem: {
    alignSelf: 'flex-start',
  },
  linkText: {
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.88)',
  },
  contactList: {
    gap: 11,
  },
  addressGreen: {
    fontSize: 13.5,
    lineHeight: 21,
    color: '#4CA63E',
    fontWeight: '600',
  },
  contactText: {
    fontSize: 13.5,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.9)',
  },
  copyrightBar: {
    width: '100%',
    backgroundColor: '#C5AA8C',
    paddingVertical: 14,
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
  },
  copyrightInner: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  copyrightLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(30, 24, 18, 0.25)',
  },
  copyrightText: {
    fontSize: 13,
    color: '#2B2219',
  },
  copyrightBold: {
    fontWeight: '700',
    color: '#1A140E',
  },
});
