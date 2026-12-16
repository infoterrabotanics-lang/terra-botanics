import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import {
  User,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { COLORS, LAYOUT } from '../theme/colors';
import { GrassEdgeSvg } from './BrandSvg';
import { CtaFooterBand } from './CtaFooterBand';
import { Navbar } from './Navbar';

interface MyAccountPageProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onScrollToTop: () => void;
}

interface UserProfile {
  fullName?: string;
  mobile?: string;
  email?: string;
}

const accountHeroBg = require('../../assets/images/seedlings-soil.jpg');

function mapFirebaseError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please log in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled in Firebase Console.';
    default:
      return error instanceof Error
        ? error.message
        : 'Authentication failed. Please try again.';
  }
}

export function MyAccountPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
}: MyAccountPageProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const [currentUser, setCurrentUser] = useState<User | null>(auth.currentUser);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  // Register state
  const [regName, setRegName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regFeedback, setRegFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  // Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (!user) {
        setProfile(null);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'users', user.uid));
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        } else {
          setProfile({
            fullName: user.displayName ?? undefined,
            email: user.email ?? undefined,
          });
        }
      } catch {
        // Fallback to Firebase Auth user fields if Firestore rules are not yet configured
        setProfile({
          fullName: user.displayName ?? undefined,
          email: user.email ?? undefined,
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const email = loginIdentifier.trim();
    if (!email || !loginPassword) {
      setLoginFeedback({
        text: 'Please enter your email address and password.',
        isError: true,
      });
      return;
    }

    if (!email.includes('@')) {
      setLoginFeedback({
        text: 'Please sign in using your registered email address.',
        isError: true,
      });
      return;
    }

    setLoginLoading(true);
    setLoginFeedback(null);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );
      await signInWithEmailAndPassword(auth, email, loginPassword);
      setLoginPassword('');
      setLoginFeedback({
        text: 'Logged in successfully!',
        isError: false,
      });
    } catch (error) {
      setLoginFeedback({
        text: mapFirebaseError(error),
        isError: true,
      });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleResetPassword = async () => {
    const email = loginIdentifier.trim();
    if (!email || !email.includes('@')) {
      setLoginFeedback({
        text: 'Enter your email address above first to receive a password reset link.',
        isError: true,
      });
      return;
    }

    setLoginLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setLoginFeedback({
        text: `Password reset email sent to ${email}.`,
        isError: false,
      });
    } catch (error) {
      setLoginFeedback({
        text: mapFirebaseError(error),
        isError: true,
      });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async () => {
    const fullName = regName.trim();
    const mobile = regMobile.trim();
    const email = regEmail.trim();

    if (!fullName || !mobile || !email || !regPassword) {
      setRegFeedback({
        text: 'Please fill in all required registration fields.',
        isError: true,
      });
      return;
    }

    setRegLoading(true);
    setRegFeedback(null);
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        regPassword
      );
      await updateProfile(credential.user, { displayName: fullName });

      try {
        await setDoc(doc(db, 'users', credential.user.uid), {
          fullName,
          mobile,
          email,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Account is created in Firebase Auth even if Firestore rules block profile write
      }

      setProfile({ fullName, mobile, email });
      setRegName('');
      setRegMobile('');
      setRegEmail('');
      setRegPassword('');
      setRegFeedback({
        text: `Account created for ${fullName}!`,
        isError: false,
      });
    } catch (error) {
      setRegFeedback({
        text: mapFirebaseError(error),
        isError: true,
      });
    } finally {
      setRegLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setLoginFeedback(null);
    setRegFeedback(null);
  };

  return (
    <View style={styles.pageRoot}>
      {/* Hero Banner with High-Contrast Green Seedlings Background */}
      <View style={[styles.heroBg, compact && styles.heroBgCompact]}>
        <Image
          source={accountHeroBg}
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
            My account
          </Text>
          <View style={styles.breadcrumbRow}>
            <Pressable onPress={() => onSelectNav('home')}>
              <Text style={styles.breadcrumbLink}>Home</Text>
            </Pressable>
            <Text style={styles.breadcrumbSep}>»</Text>
            <Text style={styles.breadcrumbCurrent}>My account</Text>
          </View>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </View>

      {/* Main Auth / Account Area */}
      <View style={[styles.cardsSection, compact && styles.cardsSectionCompact]}>
        {currentUser ? (
          <View style={[styles.loggedInContainer, compact && styles.loggedInContainerCompact]}>
            <View style={[styles.outerCard, compact && styles.outerCardCompact]}>
              <Text style={[styles.cardHeading, compact && styles.cardHeadingCompact]}>
                Welcome to Terrabotanics
              </Text>
              <View style={[styles.innerFormBox, compact && styles.innerFormBoxCompact]}>
                <View style={styles.accountDetailRow}>
                  <Text style={styles.detailLabel}>Name:</Text>
                  <Text style={styles.detailValue}>
                    {profile?.fullName || currentUser.displayName || 'Customer'}
                  </Text>
                </View>
                <View style={styles.accountDetailRow}>
                  <Text style={styles.detailLabel}>Email:</Text>
                  <Text style={styles.detailValue}>
                    {profile?.email || currentUser.email}
                  </Text>
                </View>
                {profile?.mobile ? (
                  <View style={styles.accountDetailRow}>
                    <Text style={styles.detailLabel}>Mobile:</Text>
                    <Text style={styles.detailValue}>{profile.mobile}</Text>
                  </View>
                ) : null}

                <View style={[styles.accountActionsRow, compact && styles.accountActionsRowCompact]}>
                  <Pressable
                    style={styles.submitBtn}
                    onPress={() => onSelectNav('products')}
                  >
                    <Text style={styles.submitBtnText}>BROWSE PRODUCTS</Text>
                  </Pressable>

                  <Pressable style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutBtnText}>LOG OUT</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={[styles.cardsContainer, compact && styles.cardsContainerCompact]}>
            {/* Left Card: Login */}
            <View style={[styles.outerCard, compact && styles.outerCardCompact]}>
              <Text style={[styles.cardHeading, compact && styles.cardHeadingCompact]}>
                Login
              </Text>

              <View style={[styles.innerFormBox, compact && styles.innerFormBoxCompact]}>
                <Text style={styles.fieldLabel}>
                  Email address <Text style={styles.requiredStar}>*</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  value={loginIdentifier}
                  onChangeText={(text) => {
                    setLoginFeedback(null);
                    setLoginIdentifier(text);
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="you@example.com"
                  placeholderTextColor="#9CA3AF"
                />

                <Text style={styles.fieldLabel}>
                  Password <Text style={styles.requiredStar}>*</Text>
                </Text>
                <View style={styles.passwordWrap}>
                  <TextInput
                    style={styles.passwordInput}
                    value={loginPassword}
                    onChangeText={(text) => {
                      setLoginFeedback(null);
                      setLoginPassword(text);
                    }}
                    secureTextEntry={!showLoginPassword}
                  />
                  <Pressable
                    style={styles.eyeBtn}
                    onPress={() => setShowLoginPassword((prev) => !prev)}
                    accessibilityLabel="Toggle login password visibility"
                  >
                    <Feather
                      name={showLoginPassword ? 'eye' : 'eye-off'}
                      size={16}
                      color={COLORS.textPrimary}
                    />
                  </Pressable>
                </View>

                {/* Remember me */}
                <Pressable
                  style={styles.rememberRow}
                  onPress={() => setRememberMe((prev) => !prev)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      rememberMe && styles.checkboxChecked,
                    ]}
                  >
                    {rememberMe ? (
                      <Feather name="check" size={11} color={COLORS.white} />
                    ) : null}
                  </View>
                  <Text style={styles.rememberText}>Remember me</Text>
                </Pressable>

                {loginFeedback ? (
                  <Text
                    style={[
                      styles.feedbackText,
                      loginFeedback.isError && styles.feedbackError,
                    ]}
                  >
                    {loginFeedback.text}
                  </Text>
                ) : null}

                <Pressable
                  style={[
                    styles.submitBtn,
                    loginLoading && styles.submitBtnDisabled,
                  ]}
                  onPress={handleLogin}
                  disabled={loginLoading}
                >
                  {loginLoading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={styles.submitBtnText}>LOG IN</Text>
                  )}
                </Pressable>

                <Pressable
                  style={styles.lostPwdBtn}
                  onPress={handleResetPassword}
                  disabled={loginLoading}
                >
                  <Text style={styles.lostPwdText}>Lost your password?</Text>
                </Pressable>
              </View>
            </View>

            {/* Right Card: Register */}
            <View style={[styles.outerCard, compact && styles.outerCardCompact]}>
              <Text style={[styles.cardHeading, compact && styles.cardHeadingCompact]}>
                Register
              </Text>

              <View style={[styles.innerFormBox, compact && styles.innerFormBoxCompact]}>
                <Text style={styles.fieldLabel}>
                  Full Name <Text style={styles.requiredStar}>*</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  value={regName}
                  onChangeText={(text) => {
                    setRegFeedback(null);
                    setRegName(text);
                  }}
                />

                <Text style={styles.fieldLabel}>
                  Mobile Number <Text style={styles.requiredStar}>*</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  value={regMobile}
                  onChangeText={(text) => {
                    setRegFeedback(null);
                    setRegMobile(text);
                  }}
                  keyboardType="phone-pad"
                />

                <Text style={styles.fieldLabel}>
                  Email address <Text style={styles.requiredStar}>*</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  value={regEmail}
                  onChangeText={(text) => {
                    setRegFeedback(null);
                    setRegEmail(text);
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Text style={styles.fieldLabel}>
                  Password <Text style={styles.requiredStar}>*</Text>
                </Text>
                <View style={styles.passwordWrap}>
                  <TextInput
                    style={styles.passwordInput}
                    value={regPassword}
                    onChangeText={(text) => {
                      setRegFeedback(null);
                      setRegPassword(text);
                    }}
                    secureTextEntry={!showRegPassword}
                  />
                  <Pressable
                    style={styles.eyeBtn}
                    onPress={() => setShowRegPassword((prev) => !prev)}
                    accessibilityLabel="Toggle register password visibility"
                  >
                    <Feather
                      name={showRegPassword ? 'eye' : 'eye-off'}
                      size={16}
                      color={COLORS.textPrimary}
                    />
                  </Pressable>
                </View>

                <Text style={styles.privacyNotice}>
                  Your personal data will be used to support your experience
                  throughout this website, to manage access to your account, and
                  for other purposes described in our{' '}
                  <Text style={styles.privacyLink}>privacy policy</Text>.
                </Text>

                {regFeedback ? (
                  <Text
                    style={[
                      styles.feedbackText,
                      regFeedback.isError && styles.feedbackError,
                    ]}
                  >
                    {regFeedback.text}
                  </Text>
                ) : null}

                <Pressable
                  style={[
                    styles.submitBtn,
                    regLoading && styles.submitBtnDisabled,
                  ]}
                  onPress={handleRegister}
                  disabled={regLoading}
                >
                  {regLoading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={styles.submitBtnText}>REGISTER</Text>
                  )}
                </Pressable>
              </View>
            </View>
          </View>
        )}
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
    paddingTop: 32,
    paddingBottom: 82,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 46,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breadcrumbLink: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  breadcrumbSep: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
  },
  breadcrumbCurrent: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 15,
    fontWeight: '500',
  },
  grassEdgeWrapper: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 32,
  },
  cardsSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 56,
    paddingBottom: 140,
  },
  loggedInContainer: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
  },
  accountDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  detailLabel: {
    width: 80,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  detailValue: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  accountActionsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 22,
  },
  logoutBtn: {
    borderWidth: 1.5,
    borderColor: '#DC2626',
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtnText: {
    color: '#DC2626',
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  cardsContainer: {
    width: '100%',
    maxWidth: 1140,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 32,
  },
  outerCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 36,
    borderWidth: 1,
    borderColor: '#EDEDED',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
  },
  cardHeading: {
    fontSize: 34,
    fontWeight: '800',
    color: '#0B2814',
    marginBottom: 24,
  },
  innerFormBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    padding: 28,
  },
  fieldLabel: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 10,
  },
  requiredStar: {
    color: '#DC2626',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15.5,
    color: COLORS.textPrimary,
    marginBottom: 22,
    backgroundColor: COLORS.white,
  },
  passwordWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    marginBottom: 22,
    backgroundColor: COLORS.white,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15.5,
    color: COLORS.textPrimary,
  },
  eyeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 22,
    alignSelf: 'flex-start',
  },
  checkbox: {
    width: 17,
    height: 17,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  checkboxChecked: {
    backgroundColor: '#2E9E33',
    borderColor: '#2E9E33',
  },
  rememberText: {
    fontSize: 14.5,
    color: '#4B5563',
  },
  privacyNotice: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
    marginBottom: 22,
  },
  privacyLink: {
    color: '#2E9E33',
    fontWeight: '600',
  },
  feedbackText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B6E1D',
    marginBottom: 14,
  },
  feedbackError: {
    color: '#DC2626',
  },
  submitBtn: {
    backgroundColor: '#2E9E33',
    borderRadius: 4,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  submitBtnDisabled: {
    opacity: 0.7,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  lostPwdBtn: {
    alignSelf: 'flex-start',
  },
  lostPwdText: {
    fontSize: 14,
    color: '#2E9E33',
    fontWeight: '500',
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
  cardsSectionCompact: {
    paddingTop: 32,
    paddingBottom: 72,
  },
  loggedInContainerCompact: {
    paddingHorizontal: 20,
  },
  cardsContainerCompact: {
    flexDirection: 'column',
    gap: 24,
    paddingHorizontal: 20,
  },
  outerCardCompact: {
    padding: 20,
  },
  cardHeadingCompact: {
    fontSize: 26,
    marginBottom: 18,
  },
  innerFormBoxCompact: {
    padding: 18,
  },
  accountActionsRowCompact: {
    flexWrap: 'wrap',
  },
});
