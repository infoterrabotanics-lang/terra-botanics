import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ProductItem, TOP_SELLING_PRODUCTS } from '../data/landingData';
import { COLORS, LAYOUT } from '../theme/colors';
import { BrandMarkG, ProductBagGraphic } from './BrandSvg';

interface TopSellingSectionProps {
  onScrollToTop: () => void;
}

const fieldBg = require('../../assets/images/hero-field.jpg');

export function TopSellingSection({ onScrollToTop }: TopSellingSectionProps) {
  const [selectedProductId, setSelectedProductId] = useState<string>('neem-cake');
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? TOP_SELLING_PRODUCTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev === TOP_SELLING_PRODUCTS.length - 1 ? 0 : prev + 1
    );
  };

  // Reorder products if user cycles carousel arrows
  const orderedProducts: ProductItem[] = [
    ...TOP_SELLING_PRODUCTS.slice(startIndex),
    ...TOP_SELLING_PRODUCTS.slice(0, startIndex),
  ];

  return (
    <View style={styles.sectionWrapper}>
      {/* Dark green top transition bar matching Figma */}
      <View style={styles.topDarkBar} />

      <ImageBackground
        source={fieldBg}
        style={styles.bgContainer}
        resizeMode="cover"
      >
        <View style={styles.bgOverlay} />

        {/* Subtle Brand Watermark behind cards */}
        <View style={styles.watermarkLeft} pointerEvents="none">
          <BrandMarkG size={340} opacity={0.35} />
        </View>

        <View style={styles.container}>
          {/* Section Header */}
          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>Top Selling Products</Text>
            <View style={styles.headerLine} />
            <View style={styles.arrowGroup}>
              <Pressable
                style={styles.navCircleBtn}
                onPress={handlePrev}
                accessibilityLabel="Previous products"
              >
                <Feather
                  name="chevron-left"
                  size={18}
                  color={COLORS.darkGreen}
                />
              </Pressable>
              <Pressable
                style={styles.navCircleBtn}
                onPress={handleNext}
                accessibilityLabel="Next products"
              >
                <Feather
                  name="chevron-right"
                  size={18}
                  color={COLORS.darkGreen}
                />
              </Pressable>
            </View>
          </View>

          {/* 4-Column Desktop Product Grid */}
          <View style={styles.productsGrid}>
            {orderedProducts.map((product) => {
              const showActions =
                product.id === selectedProductId || product.featuredActions;
              return (
                <View key={product.id} style={styles.productColumn}>
                  <Pressable
                    style={styles.productCard}
                    onPress={() => setSelectedProductId(product.id)}
                  >
                    {/* Discount Ribbon */}
                    {product.discountPercent ? (
                      <View style={styles.discountRibbon}>
                        <Text style={styles.discountText}>
                          {product.discountPercent}%
                        </Text>
                      </View>
                    ) : null}

                    {/* Bag Image Area */}
                    <View style={styles.bagStage}>
                      <ProductBagGraphic
                        bagColor={product.bagColor}
                        accentColor={product.accentColor}
                        subtitle={product.subtitle}
                      />
                    </View>
                  </Pressable>

                  {/* White Product Title Footer */}
                  <View style={styles.titleFooter}>
                    <Text style={styles.productName}>{product.name}</Text>
                  </View>

                  {/* Action Pills (Compare / Quick view / Add to wishlist) */}
                  {showActions ? (
                    <View style={styles.actionsWrap}>
                      <View style={styles.actionsRow}>
                        <Pressable style={styles.actionPill}>
                          <Text style={styles.actionPillText}>Compare</Text>
                        </Pressable>
                        <Pressable style={styles.actionPill}>
                          <Text style={styles.actionPillText}>Quick view</Text>
                        </Pressable>
                      </View>
                      <Pressable style={styles.actionPill}>
                        <Text style={styles.actionPillText}>
                          Add to wishlist
                        </Text>
                      </Pressable>
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>

        {/* Scroll to Top Button */}
        <Pressable
          style={styles.scrollTopBtn}
          onPress={onScrollToTop}
          accessibilityLabel="Scroll to top"
        >
          <Feather name="arrow-up" size={16} color={COLORS.darkGreen} />
        </Pressable>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrapper: {
    width: '100%',
  },
  topDarkBar: {
    width: '100%',
    height: 44,
    backgroundColor: '#0A1E0F',
  },
  bgContainer: {
    width: '100%',
    paddingTop: 52,
    paddingBottom: 80,
    position: 'relative',
    overflow: 'hidden',
  },
  bgOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(130, 152, 158, 0.72)',
  },
  watermarkLeft: {
    position: 'absolute',
    left: '16%',
    top: 230,
  },
  container: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    zIndex: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0D2614',
    letterSpacing: -0.3,
  },
  headerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  arrowGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    alignItems: 'flex-start',
  },
  productColumn: {
    width: '23%',
    minWidth: 230,
  },
  productCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    height: 256,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  discountRibbon: {
    position: 'absolute',
    top: 24,
    left: 0,
    backgroundColor: COLORS.discountRed,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    zIndex: 5,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  bagStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  titleFooter: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#EDF1ED',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 20,
  },
  actionsWrap: {
    marginTop: 10,
    gap: 8,
    alignItems: 'flex-start',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionPill: {
    backgroundColor: '#2B6E29',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 3,
  },
  actionPillText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '700',
  },
  scrollTopBtn: {
    position: 'absolute',
    right: 28,
    bottom: 28,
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
