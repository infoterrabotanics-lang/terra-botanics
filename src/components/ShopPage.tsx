import React, { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  SORT_OPTIONS,
  ShopCategory,
  ShopProduct,
  SortOptionId,
} from '../data/shopData';
import { COLORS, LAYOUT } from '../theme/colors';
import { GrassEdgeSvg, ProductBagGraphic } from './BrandSvg';
import { CtaFooterBand } from './CtaFooterBand';
import { Navbar } from './Navbar';

interface ShopPageProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onScrollToTop: () => void;
}

const heroBg = require('../../assets/images/seedlings-soil.jpg');
const PAGE_SIZE = 12;

export function ShopPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
}: ShopPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory | null>(
    null
  );
  const [sortBy, setSortBy] = useState<SortOptionId>('default');
  const [sortOpen, setSortOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(2000);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(
    null
  );

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_PRODUCTS.filter((p) => {
      const matchesCat = !selectedCategory || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesPrice = p.price <= appliedMaxPrice;
      return matchesCat && matchesSearch && matchesPrice;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'popularity':
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'latest':
        sorted.reverse();
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortBy, appliedMaxPrice]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, safePage]);

  const startNum =
    filteredAndSorted.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endNum = Math.min(safePage * PAGE_SIZE, filteredAndSorted.length);

  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.id === sortBy)?.label ?? 'Default sorting';

  const sidebarFeatured = useMemo(
    () =>
      SHOP_PRODUCTS.filter((p) =>
        [
          'prom-v2-shop',
          'liquid-consortia-v2',
          'kmb-shop',
          'vermicompost-v2-shop',
        ].includes(p.id)
      ),
    []
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onScrollToTop();
  };

  return (
    <View style={styles.pageRoot}>
      {/* Hero Banner */}
      <View style={styles.heroBg}>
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

        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Shop</Text>
          <View style={styles.breadcrumbRow}>
            <Pressable onPress={() => onSelectNav('home')}>
              <Text style={styles.breadcrumbLink}>Home</Text>
            </Pressable>
            <Text style={styles.breadcrumbSep}>»</Text>
            <Text style={styles.breadcrumbCurrent}>Products</Text>
          </View>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </View>

      {/* Main Shop Area */}
      <View style={styles.mainSection}>
        <View style={styles.contentContainer}>
          {/* Left Column: Toolbar + 4-Col Grid + Pagination */}
          <View style={styles.productsColumn}>
            {/* Toolbar */}
            <View style={styles.toolbar}>
              <Text style={styles.resultsText}>
                Showing {startNum}–{endNum} of {filteredAndSorted.length} results
              </Text>

              <View style={styles.sortWrapper}>
                <Pressable
                  style={styles.sortBtn}
                  onPress={() => setSortOpen((prev) => !prev)}
                >
                  <Text style={styles.sortBtnText}>{activeSortLabel}</Text>
                  <Feather
                    name="chevron-down"
                    size={15}
                    color={COLORS.textSecondary}
                  />
                </Pressable>

                {sortOpen ? (
                  <View style={styles.sortDropdown}>
                    {SORT_OPTIONS.map((opt) => {
                      const active = opt.id === sortBy;
                      return (
                        <Pressable
                          key={opt.id}
                          style={[
                            styles.sortOption,
                            active && styles.sortOptionActive,
                          ]}
                          onPress={() => {
                            setSortBy(opt.id);
                            setSortOpen(false);
                            setCurrentPage(1);
                          }}
                        >
                          <Text
                            style={[
                              styles.sortOptionText,
                              active && styles.sortOptionTextActive,
                            ]}
                          >
                            {opt.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                ) : null}
              </View>
            </View>

            {/* 4-Column Product Grid */}
            <View style={styles.grid}>
              {pageProducts.map((product) => {
                const isHovered = hoveredId === product.id;
                return (
                  <View
                    key={product.id}
                    style={styles.productItem}
                    onPointerEnter={() => setHoveredId(product.id)}
                    onPointerLeave={() => setHoveredId(null)}
                  >
                    <Pressable
                      style={[
                        styles.productCard,
                        isHovered && styles.productCardHovered,
                      ]}
                      onPress={() => setQuickViewProduct(product)}
                    >
                      {product.discountPercent ? (
                        <View style={styles.discountRibbon}>
                          <Text style={styles.discountText}>
                            {product.discountPercent}%
                          </Text>
                        </View>
                      ) : null}

                      <ProductBagGraphic
                        bagColor={product.bagColor}
                        accentColor={product.accentColor}
                        subtitle={product.subtitle}
                      />

                      {isHovered ? (
                        <View style={styles.hoverOverlay}>
                          <View style={styles.hoverActionsCol}>
                            <Pressable
                              style={styles.hoverCircleBtn}
                              onPress={() => setQuickViewProduct(product)}
                            >
                              <Feather
                                name="map-pin"
                                size={14}
                                color={COLORS.darkGreen}
                              />
                            </Pressable>
                            <Pressable
                              style={styles.hoverCircleBtn}
                              onPress={() => setQuickViewProduct(product)}
                            >
                              <Feather
                                name="shuffle"
                                size={14}
                                color={COLORS.darkGreen}
                              />
                            </Pressable>
                            <Pressable
                              style={styles.hoverCircleBtn}
                              onPress={() => setQuickViewProduct(product)}
                            >
                              <Feather
                                name="heart"
                                size={14}
                                color={COLORS.darkGreen}
                              />
                            </Pressable>
                            <Pressable
                              style={styles.hoverCircleBtn}
                              onPress={() => setQuickViewProduct(product)}
                            >
                              <Feather
                                name="eye"
                                size={14}
                                color={COLORS.darkGreen}
                              />
                            </Pressable>
                          </View>
                        </View>
                      ) : null}
                    </Pressable>

                    <Text style={styles.productName}>{product.name}</Text>

                    {product.featuredActions || isHovered ? (
                      <View style={styles.pillActions}>
                        <Pressable
                          style={styles.greenPill}
                          onPress={() => setQuickViewProduct(product)}
                        >
                          <Text style={styles.greenPillText}>Compare</Text>
                        </Pressable>
                        <Pressable
                          style={styles.greenPill}
                          onPress={() => setQuickViewProduct(product)}
                        >
                          <Text style={styles.greenPillText}>Quick view</Text>
                        </Pressable>
                        <Pressable
                          style={styles.greenPill}
                          onPress={() => setQuickViewProduct(product)}
                        >
                          <Text style={styles.greenPillText}>
                            Add to wishlist
                          </Text>
                        </Pressable>
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>

            {/* Pagination */}
            {totalPages > 1 ? (
              <View style={styles.paginationRow}>
                {safePage > 1 ? (
                  <Pressable
                    style={styles.pageBtn}
                    onPress={() => handlePageChange(safePage - 1)}
                  >
                    <Text style={styles.pageBtnText}>«</Text>
                  </Pressable>
                ) : null}

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => {
                    const isActive = page === safePage;
                    return (
                      <Pressable
                        key={page}
                        style={[
                          styles.pageBtn,
                          isActive && styles.pageBtnActive,
                        ]}
                        onPress={() => handlePageChange(page)}
                      >
                        <Text
                          style={[
                            styles.pageBtnText,
                            isActive && styles.pageBtnTextActive,
                          ]}
                        >
                          {page}
                        </Text>
                      </Pressable>
                    );
                  }
                )}

                {safePage < totalPages ? (
                  <Pressable
                    style={styles.pageBtn}
                    onPress={() => handlePageChange(safePage + 1)}
                  >
                    <Text style={styles.pageBtnText}>»</Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </View>

          {/* Right Sidebar */}
          <View style={styles.sidebarColumn}>
            {/* Search Box */}
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search products..."
                placeholderTextColor="#7A827C"
                value={searchQuery}
                onChangeText={(text) => {
                  setSearchQuery(text);
                  setCurrentPage(1);
                }}
              />
              <Pressable style={styles.searchBtn}>
                <Feather name="search" size={16} color={COLORS.textPrimary} />
              </Pressable>
            </View>

            {/* Product Categories */}
            <View style={styles.widget}>
              <Text style={styles.widgetTitle}>Product categories</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.catList}>
                {SHOP_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <Pressable
                      key={cat}
                      style={styles.catRow}
                      onPress={() => {
                        setSelectedCategory(active ? null : cat);
                        setCurrentPage(1);
                      }}
                    >
                      <Feather
                        name="chevron-right"
                        size={14}
                        color={active ? COLORS.primaryGreen : COLORS.textMuted}
                      />
                      <Text
                        style={[
                          styles.catText,
                          active && styles.catTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Filter by Price */}
            <View style={styles.widget}>
              <Text style={styles.widgetTitle}>Filter by price</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.priceSliderRow}>
                <View style={styles.sliderThumb} />
                <View style={styles.sliderTrack} />
                <Pressable
                  style={styles.sliderThumb}
                  onPress={() =>
                    setMaxPrice((prev) => (prev === 2000 ? 750 : 2000))
                  }
                />
              </View>

              <View style={styles.priceActionRow}>
                <Pressable
                  style={styles.filterBtn}
                  onPress={() => {
                    setAppliedMaxPrice(maxPrice);
                    setCurrentPage(1);
                  }}
                >
                  <Text style={styles.filterBtnText}>Filter</Text>
                </Pressable>
                <Text style={styles.priceRangeText}>
                  Price: ₹350 — ₹{maxPrice.toLocaleString('en-IN')}
                </Text>
              </View>
            </View>

            {/* Mini Products List */}
            <View style={styles.widget}>
              <Text style={styles.widgetTitle}>Products</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.miniList}>
                {sidebarFeatured.map((item) => (
                  <Pressable
                    key={item.id}
                    style={styles.miniRow}
                    onPress={() => setQuickViewProduct(item)}
                  >
                    <View style={styles.miniThumbWrap}>
                      <View style={styles.miniBagScale}>
                        <ProductBagGraphic
                          bagColor={item.bagColor}
                          accentColor={item.accentColor}
                          subtitle={item.subtitle}
                        />
                      </View>
                    </View>
                    <Text style={styles.miniTitle}>{item.name}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Quick View Modal */}
      <Modal
        visible={quickViewProduct !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setQuickViewProduct(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Pressable
              style={styles.modalClose}
              onPress={() => setQuickViewProduct(null)}
            >
              <Feather name="x" size={20} color={COLORS.textPrimary} />
            </Pressable>

            {quickViewProduct ? (
              <View style={styles.modalBody}>
                <ProductBagGraphic
                  bagColor={quickViewProduct.bagColor}
                  accentColor={quickViewProduct.accentColor}
                  subtitle={quickViewProduct.subtitle}
                />
                <View style={styles.modalInfo}>
                  <Text style={styles.modalCat}>
                    {quickViewProduct.category}
                  </Text>
                  <Text style={styles.modalTitle}>{quickViewProduct.name}</Text>
                  <Text style={styles.modalPrice}>
                    ₹{quickViewProduct.price}
                  </Text>
                  <Text style={styles.modalDesc}>
                    {quickViewProduct.description}
                  </Text>
                  <Pressable
                    style={styles.filterBtn}
                    onPress={() => {
                      setQuickViewProduct(null);
                      onSelectNav('contact');
                    }}
                  >
                    <Text style={styles.filterBtnText}>
                      Enquire / Bulk Order
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </Modal>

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
  mainSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 56,
    paddingBottom: 140,
  },
  contentContainer: {
    width: '100%',
    maxWidth: 1280,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 36,
  },
  productsColumn: {
    flex: 2.5,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
    zIndex: 20,
  },
  resultsText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  sortWrapper: {
    position: 'relative',
    zIndex: 30,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: COLORS.white,
  },
  sortBtnText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  sortDropdown: {
    position: 'absolute',
    top: 46,
    right: 0,
    width: 220,
    backgroundColor: '#52525B',
    borderRadius: 8,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  sortOption: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  sortOptionActive: {
    backgroundColor: '#2563EB',
  },
  sortOptionText: {
    color: COLORS.white,
    fontSize: 13,
  },
  sortOptionTextActive: {
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
  },
  productItem: {
    width: '22.8%',
    minWidth: 195,
    marginBottom: 16,
  },
  productCard: {
    height: 236,
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F2F0',
  },
  productCardHovered: {
    borderTopLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  discountRibbon: {
    position: 'absolute',
    top: 20,
    left: 0,
    backgroundColor: COLORS.discountRed,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    zIndex: 5,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  hoverOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 18, 0.45)',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 12,
  },
  hoverActionsCol: {
    gap: 8,
  },
  hoverCircleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0A2512',
    lineHeight: 20,
    marginTop: 12,
  },
  pillActions: {
    marginTop: 10,
    gap: 6,
    alignItems: 'flex-start',
  },
  greenPill: {
    backgroundColor: '#2B6E29',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
  },
  greenPillText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '700',
  },
  paginationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 40,
  },
  pageBtn: {
    width: 38,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageBtnActive: {
    backgroundColor: '#1E7E22',
  },
  pageBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  pageBtnTextActive: {
    color: COLORS.white,
  },
  sidebarColumn: {
    width: 280,
    gap: 32,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  searchBtn: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderLeftWidth: 1,
    borderLeftColor: '#E5E7EB',
  },
  widget: {
    gap: 10,
  },
  widgetTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0A2512',
  },
  widgetUnderline: {
    width: 26,
    height: 2,
    backgroundColor: '#1E7E22',
    marginBottom: 4,
  },
  catList: {
    gap: 2,
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  catText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  catTextActive: {
    color: COLORS.primaryGreen,
  },
  priceSliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  sliderThumb: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#1E7E22',
    backgroundColor: COLORS.white,
  },
  sliderTrack: {
    flex: 1,
    height: 3,
    backgroundColor: '#1E7E22',
  },
  priceActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  filterBtn: {
    backgroundColor: '#2B6E29',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  filterBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
  priceRangeText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  miniList: {
    gap: 14,
  },
  miniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  miniThumbWrap: {
    width: 52,
    height: 52,
    borderRadius: 4,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  miniBagScale: {
    transform: [{ scale: 0.24 }],
  },
  miniTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#0A2512',
    lineHeight: 18,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 32,
    position: 'relative',
  },
  modalClose: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 6,
    zIndex: 5,
  },
  modalBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  modalInfo: {
    flex: 1,
    gap: 10,
  },
  modalCat: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryGreen,
    letterSpacing: 0.8,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0A2512',
  },
  modalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E7E22',
  },
  modalDesc: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
});
