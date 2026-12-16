import React, { useState } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { ShopCategory, ShopProduct } from '../data/shopData';
import { COLORS, LAYOUT } from '../theme/colors';
import { CtaFooterBand } from './CtaFooterBand';
import { Navbar } from './Navbar';

interface ProductDetailPageProps {
  product: ShopProduct;
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCategory: (category: ShopCategory) => void;
  onContactForPrice: () => void;
  onScrollToTop: () => void;
}

const DETAIL_COPY: Record<string, string> = {
  azotobacter:
    'IS:9138 is an Indian Standards (IS) code for Azotobacter biofertilizer formulations, which specify the requirements for these organic products to ensure they are effective, safe, and meet quality standards. While specific details of the IS:9138 standard itself are not provided in the search results, it outlines the specifications for Azotobacter biofertilizers, a free-living bacteria that fixes atmospheric nitrogen, promoting plant growth, increasing crop yields, and improving soil health by producing growth-promoting substances and enhancing nutrient availability.',
  azospirillum:
    'IS:14806 is an Indian Standards (IS) code for Azospirillum biofertilizer formulations. It sets the requirements that keep these organic products effective, safe, and consistent in quality. Azospirillum is a nitrogen-fixing bacterium that colonises the root zone, boosts root growth, and improves natural nitrogen availability for cereals and vegetables.',
  rhizobium:
    'IS:8268 is an Indian Standards (IS) code for Rhizobium inoculant biofertilizers. It specifies the quality requirements for these living cultures so they remain effective and safe for farm use. Rhizobium forms a symbiotic relationship with pulses, groundnut, and other legumes, fixing atmospheric nitrogen and supporting stronger nodulation and crop growth.',
  'castorseed-cake':
    'IS 3029 is an Indian Standards (IS) code for castorseed cake used as an organic fertilizer. It outlines the quality requirements for this natural oilcake so it stays effective and safe for soil application. Castorseed cake supplies organic nitrogen and micronutrients, nourishes crops, and helps build healthier soil without chemical fertilizers.',
};

const REVIEW_COUNTS: Record<string, number> = {
  azotobacter: 3,
  'neem-cake-shop': 5,
  'prom-v2-shop': 4,
  'liquid-consortia-v2': 4,
  'vermicompost-v2-shop': 6,
  'city-compost-v2': 3,
};

function detailCopy(product: ShopProduct): string {
  return (
    DETAIL_COPY[product.id] ??
    `${product.description} Terrabotanics prepares this organic input so it stays effective, safe, and consistent for farm use. It supports healthier soil, stronger plant growth, better nutrient availability, and more reliable crop yields.`
  );
}

function StarRow({ rating }: { rating: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <View style={styles.starRow}>
      {Array.from({ length: 5 }, (_, index) => (
        <FontAwesome5
          key={index}
          name="star"
          solid={index < filled}
          size={14}
          color={index < filled ? '#F5B400' : '#D5D5D5'}
        />
      ))}
    </View>
  );
}

export function ProductDetailPage({
  product,
  activeNavId,
  onSelectNav,
  onOpenCategory,
  onContactForPrice,
  onScrollToTop,
}: ProductDetailPageProps) {
  const { width } = useWindowDimensions();
  const stacked = width < 900;
  const [wishlisted, setWishlisted] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const reviewCount = product.reviewCount ?? REVIEW_COUNTS[product.id] ?? 3;
  const reviewLabel =
    reviewCount === 1 ? '1 customer review' : `${reviewCount} customer reviews`;

  const shareText = encodeURIComponent(
    `${product.name} — Terrabotanics organic fertilizer`
  );
  const shareUrl = encodeURIComponent('https://terrabotanics.com');

  const openShare = (network: 'facebook' | 'twitter' | 'linkedin') => {
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    };
    Linking.openURL(urls[network]);
  };

  return (
    <View style={styles.pageRoot}>
      <Navbar inline activeNavId={activeNavId} onSelectNav={onSelectNav} />

      <View style={styles.main}>
        <View
          style={[
            styles.productRow,
            stacked && styles.productRowStacked,
          ]}
        >
          <View style={[styles.imageColumn, stacked && styles.imageColumnStacked]}>
            <Pressable
              style={styles.imagePressable}
              onPress={() => setZoomOpen(true)}
              accessibilityLabel="View larger product image"
            >
              <Image
                source={product.image}
                style={[styles.productImage, stacked && styles.productImageStacked]}
                resizeMode="contain"
              />
            </Pressable>
            <Pressable
              style={styles.zoomBtn}
              onPress={() => setZoomOpen(true)}
              accessibilityLabel="Zoom product image"
            >
              <Feather name="search" size={16} color="#6B7280" />
            </Pressable>
          </View>

          <View style={styles.infoColumn}>
            <Text style={styles.title}>{product.name}</Text>

            <View style={styles.ratingRow}>
              <StarRow rating={product.rating} />
              <Text style={styles.reviewText}>
                ({reviewCount}) ({reviewLabel})
              </Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.description}>{detailCopy(product)}</Text>

            <View style={styles.iconRow}>
              <Pressable
                style={styles.iconBtn}
                onPress={() => openShare('facebook')}
                accessibilityLabel="Share product"
              >
                <Feather name="share-2" size={16} color="#4B5563" />
              </Pressable>
              <Pressable
                style={styles.iconBtn}
                onPress={() => setWishlisted((prev) => !prev)}
                accessibilityLabel="Add to wishlist"
              >
                <Feather
                  name="heart"
                  size={16}
                  color={wishlisted ? '#E11D48' : '#4B5563'}
                />
              </Pressable>
              <Pressable
                style={styles.iconBtn}
                onPress={() => setZoomOpen(true)}
                accessibilityLabel="Quick view image"
              >
                <Feather name="eye" size={16} color="#4B5563" />
              </Pressable>
            </View>

            <Pressable style={styles.priceBtn} onPress={onContactForPrice}>
              <Text style={styles.priceBtnText}>Contact for Price</Text>
            </Pressable>

            <Pressable
              style={styles.wishlistRow}
              onPress={() => setWishlisted((prev) => !prev)}
            >
              <Feather
                name="heart"
                size={16}
                color={wishlisted ? '#E11D48' : '#3C9A40'}
              />
              <Text style={styles.wishlistText}>
                {wishlisted ? 'Added to wishlist' : 'Add to wishlist'}
              </Text>
            </Pressable>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <Feather name="check-circle" size={15} color="#3C9A40" />
              <Text style={styles.metaText}>
                <Text style={styles.metaStrong}>SKU:</Text> N/A
              </Text>
            </View>
            <View style={styles.metaRow}>
              <Feather name="check-circle" size={15} color="#3C9A40" />
              <Text style={styles.metaText}>
                <Text style={styles.metaStrong}>Category: </Text>
              </Text>
              <Pressable onPress={() => onOpenCategory(product.category)}>
                <Text style={styles.categoryLink}>{product.category}</Text>
              </Pressable>
            </View>

            <View style={styles.shareRow}>
              <Text style={styles.shareLabel}>Share:</Text>
              <Pressable
                onPress={() => openShare('facebook')}
                accessibilityLabel="Share on Facebook"
                hitSlop={6}
              >
                <FontAwesome5 name="facebook-f" size={14} color="#3A3A3A" />
              </Pressable>
              <Pressable
                onPress={() => openShare('twitter')}
                accessibilityLabel="Share on Twitter"
                hitSlop={6}
              >
                <FontAwesome5 name="twitter" size={14} color="#3A3A3A" />
              </Pressable>
              <Pressable
                onPress={() => openShare('linkedin')}
                accessibilityLabel="Share on LinkedIn"
                hitSlop={6}
              >
                <FontAwesome5 name="linkedin-in" size={14} color="#3A3A3A" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      <CtaFooterBand
        onSelectNav={onSelectNav}
        onGetQuotePress={onContactForPrice}
        onReadMorePress={() => onSelectNav('about')}
        onScrollToTop={onScrollToTop}
      />

      <Modal
        visible={zoomOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setZoomOpen(false)}
      >
        <Pressable style={styles.zoomBackdrop} onPress={() => setZoomOpen(false)}>
          <View style={styles.zoomCard}>
            <Image
              source={product.image}
              style={styles.zoomImage}
              resizeMode="contain"
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  pageRoot: {
    width: '100%',
    backgroundColor: COLORS.white,
  },
  main: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    paddingTop: 36,
    paddingBottom: 72,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 48,
  },
  productRowStacked: {
    flexDirection: 'column',
    gap: 28,
  },
  imageColumn: {
    flex: 1.05,
    minHeight: 520,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  imageColumnStacked: {
    width: '100%',
    minHeight: 320,
    flex: undefined,
  },
  imagePressable: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: '100%',
    height: 520,
  },
  productImageStacked: {
    height: 340,
  },
  zoomBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoColumn: {
    flex: 1,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  reviewText: {
    fontSize: 14,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#E6E6E6',
    marginBottom: 18,
  },
  description: {
    fontSize: 15,
    lineHeight: 26,
    color: '#4B5563',
    marginBottom: 22,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  priceBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#3C9A40',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 3,
    marginBottom: 16,
  },
  priceBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  wishlistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  wishlistText: {
    color: '#3C9A40',
    fontSize: 15,
    fontWeight: '500',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  metaText: {
    fontSize: 15,
    color: '#374151',
  },
  metaStrong: {
    fontWeight: '700',
    color: '#1F2937',
  },
  categoryLink: {
    color: '#3C9A40',
    fontWeight: '600',
  },
  shareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 12,
  },
  shareLabel: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '600',
  },
  zoomBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  zoomCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 16,
  },
  zoomImage: {
    width: '100%',
    height: 520,
  },
});
