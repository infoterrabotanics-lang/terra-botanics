import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, LAYOUT } from '../theme/colors';
import { CtaFooterBand } from './CtaFooterBand';

interface BlogSectionProps {
  onSelectNav: (id: string) => void;
  onMoreArticlesPress?: () => void;
  onGetQuotePress?: () => void;
  onReadMorePress?: () => void;
  onScrollToTop: () => void;
}

export function BlogSection({
  onSelectNav,
  onMoreArticlesPress,
  onGetQuotePress,
  onReadMorePress,
  onScrollToTop,
}: BlogSectionProps) {
  return (
    <View style={styles.sectionWrapper}>
      {/* White Blog & News Content Area */}
      <View style={styles.blogWhiteArea}>
        <View style={styles.container}>
          <View style={styles.leftColumn}>
            <Text style={styles.eyebrow}>
              <Text style={styles.eyebrowGreen}>BLOG &amp; </Text>
              NEWS
            </Text>

            <Text style={styles.heading}>
              Fresh Insights,{'\n'}Soil Tips &amp;{'\n'}Farm Updates
            </Text>

            <Text style={styles.description}>
              Reach out to our Bundi team for tailored manure recommendations
              and bulk farm pricing. Share your crop and acreage details so we
              can prepare the right organic plan for you.
            </Text>

            <Pressable style={styles.moreBtn} onPress={onMoreArticlesPress}>
              <Text style={styles.moreBtnText}>More Articles</Text>
              <Feather name="arrow-right" size={15} color={COLORS.white} />
            </Pressable>
          </View>

          <View style={styles.rightSpacer} />
        </View>
      </View>

      <CtaFooterBand
        onSelectNav={onSelectNav}
        onGetQuotePress={onGetQuotePress}
        onReadMorePress={onReadMorePress}
        onScrollToTop={onScrollToTop}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrapper: {
    width: '100%',
    backgroundColor: COLORS.white,
  },
  blogWhiteArea: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 40,
    paddingBottom: 130,
  },
  container: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  leftColumn: {
    width: '40%',
    minWidth: 300,
  },
  rightSpacer: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.darkGreen,
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  eyebrowGreen: {
    color: '#4CA63E',
  },
  heading: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.darkGreen,
    lineHeight: 50,
    letterSpacing: -0.6,
    marginBottom: 20,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: COLORS.textSecondary,
    marginBottom: 28,
    maxWidth: 380,
  },
  moreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#2B7D2A',
    paddingHorizontal: 26,
    paddingVertical: 15,
    borderRadius: 6,
    gap: 14,
  },
  moreBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
});
