import React, { useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import {
  BotanicalBranchSketch,
  EcoBadgeKind,
  EcoPartnerLogo,
  GrassEdgeSvg,
} from './BrandSvg';
import { CtaFooterBand } from './CtaFooterBand';
import { Navbar } from './Navbar';

interface ContactUsPageProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onScrollToTop: () => void;
  onCallSectionLayout?: (y: number) => void;
}

const heroBg = require('../../assets/images/seedlings-soil.jpg');

const PARTNER_BADGES: EcoBadgeKind[] = [
  'greenleaf',
  'threetree',
  'greentree',
  'greenforest',
  'greentree2',
];

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=A-7%20Kesari%20Singh%20Nagar%20behind%20Govt%20College%20Bundi%20Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed';

export function ContactUsPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
  onCallSectionLayout,
}: ContactUsPageProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCallNow = (number: string) => {
    Linking.openURL(`tel:+91${number}`);
  };

  const handleOpenMaps = () => {
    Linking.openURL(
      'https://www.google.com/maps/search/?api=1&query=A-7+Kesari+Singh+Nagar+Bundi+Rajasthan'
    );
  };

  const handleSend = () => {
    if (!name.trim() || !email.trim()) {
      return;
    }
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <View style={styles.pageRoot}>
      {/* Hero Banner */}
      <View style={[styles.heroBg, compact && styles.heroBgCompact]}>
        <Image
          source={heroBg}
          style={[
            styles.heroBgImage,
            Platform.OS === 'web' ? styles.heroBgWebFilter : undefined,
          ]}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />

        <Navbar activeNavId={activeNavId} onSelectNav={onSelectNav} />

        <View style={[styles.heroContent, compact && styles.heroContentCompact]}>
          <Text style={[styles.heroTitle, compact && styles.heroTitleCompact]}>
            Contact
          </Text>
          <View style={styles.breadcrumbRow}>
            <Pressable onPress={() => onSelectNav('home')}>
              <Text style={styles.breadcrumbLink}>Home</Text>
            </Pressable>
            <Text style={styles.breadcrumbSep}>»</Text>
            <Text style={styles.breadcrumbCurrent}>Contact</Text>
          </View>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </View>

      {/* Top Contact Intro */}
      <View style={[styles.introSection, compact && styles.introSectionCompact]}>
        <View style={[styles.introContainer, compact && styles.introContainerCompact]}>
          <View style={[styles.introLeft, compact && styles.introLeftCompact]}>
            <Text style={styles.eyebrow}>CONTACT US</Text>
            <Text style={[styles.introHeading, compact && styles.introHeadingCompact]}>
              Contact us anytime{'\n'}to get help!
            </Text>
          </View>

          <View style={[styles.introRight, compact && styles.introRightCompact]}>
            <Text style={styles.introPara}>
              Searching for reliable organic manure in Rajasthan?{' '}
              <Text style={styles.boldText}>Terrabotanics</Text> supplies
              farm-tested organic fertilizers, vermicompost, and soil
              conditioners from our Bundi headquarters and Bambori farm unit.
            </Text>
            <Text style={styles.introPara}>
              Reach out for bulk agricultural orders, nursery supply,
              dealership inquiries, or crop-specific manure guidance—our team
              is happy to help.
            </Text>
          </View>
        </View>
      </View>

      {/* Handshake + Two Contact Numbers Highlight */}
      <View
        style={[styles.highlightSection, compact && styles.highlightSectionCompact]}
        onLayout={(event) =>
          onCallSectionLayout?.(event.nativeEvent.layout.y)
        }
      >
        <View style={[styles.highlightRow, compact && styles.highlightRowCompact]}>
          <View style={styles.handshakeCircle}>
            <FontAwesome5 name="handshake" size={50} color="#C68642" />
          </View>

          <View style={styles.phoneBlock}>
            <Pressable onPress={() => handleCallNow('9887788098')}>
              <Text style={[styles.bigPhoneNumber, compact && styles.bigPhoneNumberCompact]}>9887788098</Text>
            </Pressable>
            <Pressable onPress={() => handleCallNow('8890199818')}>
              <Text style={[styles.bigPhoneNumber, compact && styles.bigPhoneNumberCompact]}>8890199818</Text>
            </Pressable>
            <Text style={styles.hoursText}>
              Mon – Sat: 8 am – 5 pm, Sunday: CLOSED
            </Text>
            <Pressable
              style={styles.callNowBtn}
              onPress={() => handleCallNow('9887788098')}
            >
              <Feather name="arrow-right" size={14} color={COLORS.white} />
              <Text style={styles.callNowText}>Call us now</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.sectionDivider} />
      </View>

      {/* Address & Get in Touch Form */}
      <View style={[styles.formSection, compact && styles.formSectionCompact]}>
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

        <View style={[styles.formContainer, compact && styles.formContainerCompact]}>
          {/* Left: Address */}
          <View style={[styles.addressCol, compact && styles.addressColCompact]}>
            <Text style={[styles.colTitle, compact && styles.colTitleCompact]}>Address</Text>

            <View style={styles.infoRow}>
              <Feather name="map-pin" size={16} color={COLORS.primaryGreen} />
              <View style={styles.phoneListCol}>
                <Text style={styles.infoText}>
                  A-7 Kesari Singh nagar behind the govt.college bundi ( raj)
                </Text>
                <Text style={styles.infoText}>
                  Farm: Dhabhai krishi Farm gram. Bambori bundi ( raj )
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Feather
                name="message-circle"
                size={16}
                color={COLORS.primaryGreen}
              />
              <Text style={styles.infoText}>infoterrrabotanics@gmail.com</Text>
            </View>

            <View style={styles.infoRow}>
              <Feather name="phone" size={16} color={COLORS.primaryGreen} />
              <View style={styles.phoneListCol}>
                <Text style={styles.infoText}>+91 9887788098</Text>
                <Text style={styles.infoText}>+91 8890199818</Text>
              </View>
            </View>
          </View>

          {/* Right: Get in touch form */}
          <View style={[styles.getInTouchCol, compact && styles.getInTouchColCompact]}>
            <Text style={[styles.colTitle, compact && styles.colTitleCompact]}>Get in touch</Text>

            <View style={[styles.inputsGrid, compact && styles.inputsGridCompact]}>
              <View style={[styles.leftInputs, compact && styles.leftInputsCompact]}>
                <TextInput
                  style={styles.grayInput}
                  placeholder="Your Name"
                  placeholderTextColor="#7A827C"
                  value={name}
                  onChangeText={(t) => {
                    setSent(false);
                    setName(t);
                  }}
                />
                <TextInput
                  style={styles.grayInput}
                  placeholder="Your Email"
                  placeholderTextColor="#7A827C"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={(t) => {
                    setSent(false);
                    setEmail(t);
                  }}
                />
                <TextInput
                  style={styles.grayInput}
                  placeholder="Your Phone"
                  placeholderTextColor="#7A827C"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={(t) => {
                    setSent(false);
                    setPhone(t);
                  }}
                />
              </View>

              <View style={[styles.rightMessageCol, compact && styles.rightMessageColCompact]}>
                <TextInput
                  style={styles.grayTextarea}
                  placeholder="Message"
                  placeholderTextColor="#7A827C"
                  multiline
                  textAlignVertical="top"
                  value={message}
                  onChangeText={(t) => {
                    setSent(false);
                    setMessage(t);
                  }}
                />

                <Pressable style={styles.sendBtn} onPress={handleSend}>
                  <Text style={styles.sendBtnText}>
                    {sent ? 'Message Sent!' : 'Send'}
                  </Text>
                  <Feather
                    name={sent ? 'check' : 'chevron-right'}
                    size={15}
                    color={COLORS.white}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* Embedded Real Map Card */}
        <View style={[styles.mapWrapper, compact && styles.mapWrapperCompact]}>
          <View style={[styles.mapCard, compact && styles.mapCardCompact]}>
            {Platform.OS === 'web' ? (
              React.createElement('iframe', {
                src: MAP_EMBED_URL,
                title: 'Terrabotanics Bundi Location Map',
                loading: 'lazy',
                allowFullScreen: true,
                referrerPolicy: 'no-referrer-when-downgrade',
                style: {
                  border: 0,
                  width: '100%',
                  height: '100%',
                },
              })
            ) : (
              <View style={styles.mapCenterPin}>
                <View style={styles.pinBadge}>
                  <Feather name="map-pin" size={20} color="#DC2626" />
                </View>
                <View style={styles.pinLabelBox}>
                  <Text style={styles.pinTitle}>Terrabotanics</Text>
                  <Text style={styles.pinSub}>
                    A-7 Kesari Singh nagar behind the govt.college bundi ( raj)
                  </Text>
                </View>
              </View>
            )}

            <Pressable style={styles.openMapsBtn} onPress={handleOpenMaps}>
              <Text style={styles.openMapsText}>Open in Maps</Text>
              <Feather name="external-link" size={13} color="#374151" />
            </Pressable>
          </View>
        </View>

        {/* 5-Item Green Partner Badges Strip */}
        <View style={[styles.partnersRow, compact && styles.partnersRowCompact]}>
          {PARTNER_BADGES.map((kind) => (
            <EcoPartnerLogo key={kind} kind={kind} />
          ))}
        </View>
      </View>

      {/* Bottom Green CTA Banner + 4-Column Foliage Footer */}
      <CtaFooterBand
        onSelectNav={onSelectNav}
        onGetQuotePress={() => onSelectNav('contact')}
        onReadMorePress={() => onSelectNav('about')}
        onScrollToTop={onScrollToTop}
      />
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
    minHeight: 400,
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
    filter: 'contrast(1.28) saturate(1.7) brightness(0.95)',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(14, 52, 16, 0.28)',
  },
  heroContent: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 28,
    paddingBottom: 74,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 10,
  },
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breadcrumbLink: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '600',
  },
  breadcrumbSep: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
  },
  breadcrumbCurrent: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13.5,
    fontWeight: '500',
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
    paddingBottom: 36,
  },
  introContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 48,
  },
  introLeft: {
    flex: 0.9,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryGreen,
    letterSpacing: 1.4,
    marginBottom: 12,
  },
  introHeading: {
    fontSize: 38,
    fontWeight: '800',
    color: '#0A2512',
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  introRight: {
    flex: 1.1,
    gap: 14,
    paddingTop: 18,
  },
  introPara: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  boldText: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  highlightSection: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 16,
    paddingBottom: 40,
    alignItems: 'center',
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 48,
    marginBottom: 48,
  },
  handshakeCircle: {
    width: 136,
    height: 136,
    borderRadius: 68,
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
  phoneBlock: {
    alignItems: 'flex-start',
    gap: 6,
  },
  bigPhoneNumber: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0A2512',
    letterSpacing: 0.4,
  },
  hoursText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 10,
  },
  callNowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E7E22',
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 999,
    gap: 10,
  },
  callNowText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
  sectionDivider: {
    width: '80%',
    height: 1,
    backgroundColor: '#E5EAE5',
  },
  formSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 20,
    paddingBottom: 140,
    position: 'relative',
    overflow: 'hidden',
  },
  leftSketch: {
    position: 'absolute',
    left: 30,
    top: 10,
    opacity: 0.7,
  },
  rightSketch: {
    position: 'absolute',
    right: 30,
    top: 10,
    opacity: 0.7,
  },
  formContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 48,
    zIndex: 2,
  },
  addressCol: {
    width: '32%',
    minWidth: 240,
    gap: 18,
  },
  colTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0A2512',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
  phoneListCol: {
    flex: 1,
    gap: 4,
  },
  getInTouchCol: {
    flex: 1,
  },
  inputsGrid: {
    flexDirection: 'row',
    gap: 18,
    alignItems: 'flex-start',
  },
  leftInputs: {
    flex: 1,
    gap: 16,
  },
  grayInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  rightMessageCol: {
    flex: 1,
    gap: 18,
  },
  grayTextarea: {
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.textPrimary,
    minHeight: 112,
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1E7E22',
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 999,
    gap: 10,
  },
  sendBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
  mapWrapper: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    marginTop: 64,
    zIndex: 2,
  },
  mapCard: {
    width: '100%',
    height: 320,
    backgroundColor: '#EAECEF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D6DBE0',
    position: 'relative',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  openMapsBtn: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 4,
  },
  openMapsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  mapCenterPin: {
    alignItems: 'center',
    gap: 8,
    zIndex: 3,
  },
  pinBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  pinLabelBox: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  pinTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.darkGreen,
  },
  pinSub: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
  },
  partnersRow: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    marginTop: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 24,
  },
  partnerItem: {
    alignItems: 'center',
    gap: 6,
  },
  partnerLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.8,
  },
  heroBgCompact: {
    minHeight: 250,
  },
  heroContentCompact: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 52,
  },
  heroTitleCompact: {
    fontSize: 30,
  },
  introSectionCompact: {
    paddingTop: 32,
    paddingBottom: 28,
  },
  introContainerCompact: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    gap: 16,
  },
  introLeftCompact: {
    flex: undefined,
    width: '100%',
  },
  introHeadingCompact: {
    fontSize: 28,
    lineHeight: 36,
  },
  introRightCompact: {
    flex: undefined,
    width: '100%',
    paddingTop: 0,
  },
  highlightSectionCompact: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 32,
  },
  highlightRowCompact: {
    flexDirection: 'column',
    gap: 24,
    marginBottom: 32,
    alignItems: 'center',
  },
  bigPhoneNumberCompact: {
    fontSize: 24,
  },
  formSectionCompact: {
    paddingBottom: 72,
  },
  formContainerCompact: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    gap: 28,
  },
  addressColCompact: {
    width: '100%',
    minWidth: 0,
  },
  colTitleCompact: {
    fontSize: 26,
  },
  getInTouchColCompact: {
    flex: undefined,
    width: '100%',
  },
  inputsGridCompact: {
    flexDirection: 'column',
    gap: 16,
  },
  leftInputsCompact: {
    flex: undefined,
    width: '100%',
  },
  rightMessageColCompact: {
    flex: undefined,
    width: '100%',
  },
  mapWrapperCompact: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  mapCardCompact: {
    height: 240,
  },
  partnersRowCompact: {
    paddingHorizontal: 20,
    marginTop: 36,
    gap: 16,
  },
});
