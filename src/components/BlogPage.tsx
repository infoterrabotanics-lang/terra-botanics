import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import {
  BLOG_ARCHIVES,
  BLOG_CATEGORIES,
  BlogPost,
  INITIAL_BLOG_POSTS,
} from '../data/blogData';
import { COLORS, LAYOUT } from '../theme/colors';
import { GrassEdgeSvg } from './BrandSvg';
import { CtaFooterBand } from './CtaFooterBand';
import { Navbar } from './Navbar';

interface BlogPageProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onScrollToTop: () => void;
}

const heroBg = require('../../assets/images/seedlings-soil.jpg');
const detailPhotoLeft = require('../../assets/images/farmer-soil.jpg');
const detailPhotoRight = require('../../assets/images/project-farmhouse.jpg');

const BLOG_IMAGES: Record<BlogPost['imageKey'], ImageSourcePropType> = {
  'city-compost': require('../../assets/images/hero-field.jpg'),
  'neem-cake': require('../../assets/images/project-farmhouse.jpg'),
  psb: require('../../assets/images/project-wheat.jpg'),
};

const GALLERY_IMAGES: ImageSourcePropType[] = [
  require('../../assets/images/gallery_image1.jpg'),
  require('../../assets/images/gallery_image2.jpg'),
  require('../../assets/images/gallery_image3.jpg'),
  require('../../assets/images/galleryImage4.jpg'),
  require('../../assets/images/gallery_image5.jpg'),
  require('../../assets/images/galleryImage6.jpg'),
];

export function BlogPage({
  activeNavId,
  onSelectNav,
  onScrollToTop,
}: BlogPageProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const galleryThumbSize = compact
    ? Math.floor((width - LAYOUT.sectionPaddingHorizontal * 2 - 20) / 3)
    : 103;
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  // Subscribe to Firestore `blogs` collection and seed initial posts if empty
  useEffect(() => {
    const blogsRef = collection(db, 'blogs');
    const q = query(blogsRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        if (snapshot.empty) {
          try {
            await Promise.all(
              INITIAL_BLOG_POSTS.map((post) =>
                setDoc(doc(db, 'blogs', post.id), {
                  ...post,
                  createdAt: serverTimestamp(),
                })
              )
            );
          } catch {
            // Keep local initial posts if Firestore write is restricted by rules
          }
          setPosts(INITIAL_BLOG_POSTS);
          return;
        }

        const remotePosts: BlogPost[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as Partial<BlogPost>;
          const fallback = INITIAL_BLOG_POSTS.find((p) => p.id === docSnap.id);
          return {
            id: docSnap.id,
            title: data.title ?? fallback?.title ?? 'Untitled Article',
            date: data.date ?? fallback?.date ?? 'May 12, 2026',
            author: data.author ?? fallback?.author ?? 'Dr Kamakshi Tomar',
            categories: Array.isArray(data.categories)
              ? data.categories
              : (fallback?.categories ?? ['Organic Fertilizer']),
            excerpt: data.excerpt ?? fallback?.excerpt ?? '',
            content: data.content ?? data.excerpt ?? fallback?.content ?? '',
            imageKey: data.imageKey ?? fallback?.imageKey ?? 'city-compost',
            imageUrl: data.imageUrl,
            introParagraphs: data.introParagraphs ?? fallback?.introParagraphs,
            sections: data.sections ?? fallback?.sections,
            benefitsHeading: data.benefitsHeading ?? fallback?.benefitsHeading,
            numberedBenefits:
              data.numberedBenefits ?? fallback?.numberedBenefits,
            comparisonHeading:
              data.comparisonHeading ?? fallback?.comparisonHeading,
            comparisonColTitle:
              data.comparisonColTitle ?? fallback?.comparisonColTitle,
            comparisonRows: data.comparisonRows ?? fallback?.comparisonRows,
            closingHeading: data.closingHeading ?? fallback?.closingHeading,
            closingText: data.closingText ?? fallback?.closingText,
          };
        });
        setPosts(remotePosts);
      },
      () => {
        setPosts(INITIAL_BLOG_POSTS);
      }
    );

    return () => unsubscribe();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        !selectedCategory || post.categories.includes(selectedCategory);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, searchQuery, selectedCategory]);

  const activeArticle = useMemo(
    () => posts.find((p) => p.id === selectedPostId) ?? null,
    [posts, selectedPostId]
  );

  const openArticle = (postId: string) => {
    setSelectedPostId(postId);
    onScrollToTop();
  };

  const resolvePostImage = (post: BlogPost): ImageSourcePropType => {
    if (post.imageUrl) {
      return { uri: post.imageUrl };
    }
    return BLOG_IMAGES[post.imageKey] ?? BLOG_IMAGES['city-compost'];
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
            Blog
          </Text>
          <View style={styles.breadcrumbRow}>
            <Pressable onPress={() => onSelectNav('home')}>
              <Text style={styles.breadcrumbLink}>Home</Text>
            </Pressable>
            <Text style={styles.breadcrumbSep}>»</Text>
            <Pressable onPress={() => setSelectedPostId(null)}>
              <Text style={styles.breadcrumbCurrent}>Blog</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.grassEdgeWrapper} pointerEvents="none">
          <GrassEdgeSvg />
        </View>
      </View>

      {/* Main 2-Column Blog Content + Sidebar */}
      <View style={[styles.mainSection, compact && styles.mainSectionCompact]}>
        <View style={[styles.contentContainer, compact && styles.contentContainerCompact]}>
          {/* Left Column: Either Single Article Detail View or Blog Feed */}
          <View style={[styles.postsColumn, compact && styles.postsColumnCompact]}>
            {activeArticle ? (
              <View style={styles.blogCard}>
                <Image
                  source={resolvePostImage(activeArticle)}
                  style={[styles.blogCardImage, compact && styles.blogCardImageCompact]}
                  resizeMode="cover"
                />

                <View style={[styles.blogCardBody, compact && styles.blogCardBodyCompact]}>
                  {/* Meta Row */}
                  <View style={styles.metaRow}>
                    <View style={styles.metaItem}>
                      <Feather name="clock" size={14} color="#2E8B2D" />
                      <Text style={styles.metaText}>{activeArticle.date}</Text>
                    </View>

                    <View style={styles.metaItem}>
                      <Feather name="user" size={14} color="#2E8B2D" />
                      <Text style={styles.metaText}>
                        by{' '}
                        <Text style={styles.metaAuthor}>
                          {activeArticle.author}
                        </Text>
                      </Text>
                    </View>

                    <View style={styles.metaItem}>
                      <Feather name="tag" size={14} color="#2E8B2D" />
                      <Text style={styles.metaCategories}>
                        {activeArticle.categories.join(', ')}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.metaDividerTrack}>
                    <View style={styles.metaDividerGreen} />
                  </View>

                  {/* Article Title */}
                  <Text style={[styles.detailTitle, compact && styles.detailTitleCompact]}>
                    {activeArticle.title}
                  </Text>

                  {/* Intro Paragraphs */}
                  {(
                    activeArticle.introParagraphs ?? [activeArticle.content]
                  ).map((para, i) => (
                    <Text key={`intro-${i}`} style={styles.detailPara}>
                      {para}
                    </Text>
                  ))}

                  {/* Structured Sections */}
                  {activeArticle.sections?.map((sec, idx) => (
                    <View key={`sec-${idx}`} style={styles.detailSection}>
                      <View style={styles.sectionHr} />
                      <Text style={[styles.detailSubheading, compact && styles.detailSubheadingCompact]}>{sec.heading}</Text>
                      {sec.paragraphs.map((p, pIdx) => (
                        <Text key={`p-${pIdx}`} style={styles.detailPara}>
                          {p}
                        </Text>
                      ))}

                      {sec.bulletsHeading ? (
                        <Text style={styles.bulletsHeading}>
                          {sec.bulletsHeading}
                        </Text>
                      ) : null}

                      {sec.bullets ? (
                        <View style={styles.bulletsList}>
                          {sec.bullets.map((b) => (
                            <Text key={b} style={styles.bulletItem}>
                              • {b}
                            </Text>
                          ))}
                        </View>
                      ) : null}

                      {sec.boldTakeaway ? (
                        <Text style={styles.boldTakeaway}>
                          {sec.boldTakeaway}
                        </Text>
                      ) : null}
                    </View>
                  ))}

                  {/* Numbered Benefits */}
                  {activeArticle.numberedBenefits ? (
                    <View style={styles.detailSection}>
                      <View style={styles.sectionHr} />
                      <Text style={[styles.detailSubheading, compact && styles.detailSubheadingCompact]}>
                        {activeArticle.benefitsHeading ?? 'Key Benefits'}
                      </Text>
                      <View style={styles.benefitsList}>
                        {activeArticle.numberedBenefits.map((b) => (
                          <View key={b.title} style={styles.benefitBlock}>
                            <Text style={styles.benefitTitle}>{b.title}</Text>
                            <Text style={styles.detailPara}>
                              {b.description}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  ) : null}

                  {/* Side-by-side Illustration / Farm Photo Cards */}
                  <View style={styles.detailPhotosRow}>
                    <Image
                      source={detailPhotoLeft}
                      style={[styles.detailPhotoCard, compact && styles.detailPhotoCardCompact]}
                      resizeMode="cover"
                    />
                    <Image
                      source={detailPhotoRight}
                      style={[styles.detailPhotoCard, compact && styles.detailPhotoCardCompact]}
                      resizeMode="cover"
                    />
                  </View>

                  {/* Comparison Table */}
                  {activeArticle.comparisonRows ? (
                    <View style={styles.detailSection}>
                      <Text style={[styles.detailSubheading, compact && styles.detailSubheadingCompact]}>
                        {activeArticle.comparisonHeading ??
                          'Organic vs Chemical Fertilizers'}
                      </Text>
                      <View style={styles.tableBox}>
                        <View style={styles.tableHeaderRow}>
                          <Text style={[styles.tableCell, styles.tableHeaderText, compact && styles.tableCellCompact]}>
                            Feature
                          </Text>
                          <Text style={[styles.tableCell, styles.tableHeaderText, compact && styles.tableCellCompact]}>
                            {activeArticle.comparisonColTitle ?? 'Organic Input'}
                          </Text>
                          <Text style={[styles.tableCell, styles.tableHeaderText, compact && styles.tableCellCompact]}>
                            Chemical Fertilizers
                          </Text>
                        </View>
                        {activeArticle.comparisonRows.map((row) => (
                          <View key={row.feature} style={styles.tableRow}>
                            <Text style={[styles.tableCellText, compact && styles.tableCellTextCompact]}>
                              {row.feature}
                            </Text>
                            <Text style={[styles.tableCellText, compact && styles.tableCellTextCompact]}>
                              {row.organicValue}
                            </Text>
                            <Text style={[styles.tableCellText, compact && styles.tableCellTextCompact]}>
                              {row.chemicalValue}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  ) : null}

                  {/* Closing Section */}
                  {activeArticle.closingHeading ? (
                    <View style={styles.detailSection}>
                      <View style={styles.sectionHr} />
                      <Text style={[styles.detailSubheading, compact && styles.detailSubheadingCompact]}>
                        {activeArticle.closingHeading}
                      </Text>
                      <Text style={styles.detailPara}>
                        {activeArticle.closingText}
                      </Text>
                    </View>
                  ) : null}

                  <Pressable
                    style={styles.backBtn}
                    onPress={() => {
                      setSelectedPostId(null);
                      onScrollToTop();
                    }}
                  >
                    <Feather name="arrow-left" size={15} color={COLORS.white} />
                    <Text style={styles.readMoreText}>Back to All Blogs</Text>
                  </Pressable>
                </View>
              </View>
            ) : filteredPosts.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyText}>
                  No blog posts matched your search.
                </Text>
                <Pressable
                  style={styles.readMoreBtn}
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                >
                  <Text style={styles.readMoreText}>Show All Posts</Text>
                </Pressable>
              </View>
            ) : (
              filteredPosts.map((post) => (
                <View key={post.id} style={styles.blogCard}>
                  <Image
                    source={resolvePostImage(post)}
                    style={[styles.blogCardImage, compact && styles.blogCardImageCompact]}
                    resizeMode="cover"
                  />

                  <View style={[styles.blogCardBody, compact && styles.blogCardBodyCompact]}>
                    <View style={styles.metaRow}>
                      <View style={styles.metaItem}>
                        <Feather name="clock" size={14} color="#2E8B2D" />
                        <Text style={styles.metaText}>{post.date}</Text>
                      </View>

                      <View style={styles.metaItem}>
                        <Feather name="user" size={14} color="#2E8B2D" />
                        <Text style={styles.metaText}>
                          by{' '}
                          <Text style={styles.metaAuthor}>{post.author}</Text>
                        </Text>
                      </View>

                      <View style={styles.metaItem}>
                        <Feather name="tag" size={14} color="#2E8B2D" />
                        <Text style={styles.metaCategories}>
                          {post.categories.join(', ')}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.metaDividerTrack}>
                      <View style={styles.metaDividerGreen} />
                    </View>

                    <Text style={[styles.postTitle, compact && styles.postTitleCompact]}>
                      {post.title}
                    </Text>
                    <Text style={styles.postExcerpt}>{post.excerpt}</Text>

                    <Pressable
                      style={styles.readMoreBtn}
                      onPress={() => openArticle(post.id)}
                    >
                      <Text style={styles.readMoreText}>Read More</Text>
                    </Pressable>
                  </View>
                </View>
              ))
            )}
          </View>

          {/* Right Column: Sidebar */}
          <View style={[styles.sidebarColumn, compact && styles.sidebarColumnCompact]}>
            {/* Search Box */}
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#7A827C"
                value={searchQuery}
                onChangeText={(text) => {
                  setSelectedPostId(null);
                  setSearchQuery(text);
                }}
              />
              <Pressable
                style={styles.searchBtn}
                accessibilityLabel="Search articles"
              >
                <Feather name="search" size={16} color={COLORS.textPrimary} />
              </Pressable>
            </View>

            {/* Categories */}
            <View style={styles.sidebarWidget}>
              <Text style={styles.widgetTitle}>Categories</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.listGroup}>
                {BLOG_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.name;
                  return (
                    <Pressable
                      key={cat.name}
                      style={styles.catRow}
                      onPress={() => {
                        setSelectedPostId(null);
                        setSelectedCategory(isActive ? null : cat.name);
                      }}
                    >
                      <View style={styles.catLeft}>
                        <Feather
                          name="chevron-right"
                          size={14}
                          color={
                            isActive ? COLORS.primaryGreen : COLORS.textMuted
                          }
                        />
                        <Text
                          style={[
                            styles.catLabel,
                            isActive && styles.catLabelActive,
                          ]}
                        >
                          {cat.name}
                        </Text>
                      </View>
                      <View style={styles.countBadge}>
                        <Text style={styles.countBadgeText}>{cat.count}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Archives */}
            <View style={styles.sidebarWidget}>
              <Text style={styles.widgetTitle}>Archives</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.listGroup}>
                {BLOG_ARCHIVES.map((archive) => (
                  <Pressable key={archive} style={styles.catRow}>
                    <View style={styles.catLeft}>
                      <Feather
                        name="chevron-right"
                        size={14}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.catLabel}>{archive}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Recent Posts */}
            <View style={styles.sidebarWidget}>
              <Text style={styles.widgetTitle}>Recent Posts</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.recentGroup}>
                {posts.slice(0, 3).map((post) => (
                  <Pressable
                    key={post.id}
                    style={styles.recentRow}
                    onPress={() => openArticle(post.id)}
                  >
                    <Image
                      source={resolvePostImage(post)}
                      style={styles.recentThumb}
                      resizeMode="cover"
                    />
                    <View style={styles.recentInfo}>
                      <Text style={styles.recentTitle} numberOfLines={3}>
                        {post.title}
                      </Text>
                      <View style={styles.recentDateRow}>
                        <MaterialCommunityIcons
                          name="calendar-blank-outline"
                          size={13}
                          color="#2E8B2D"
                        />
                        <Text style={styles.recentDate}>{post.date}</Text>
                      </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Gallery */}
            <View style={styles.sidebarWidget}>
              <Text style={styles.widgetTitle}>Gallery</Text>
              <View style={styles.widgetUnderline} />

              <View style={styles.galleryGrid}>
                {GALLERY_IMAGES.map((img, idx) => (
                  <Image
                    key={`gal-${idx}`}
                    source={img}
                    style={[
                      styles.galleryThumb,
                      compact && {
                        width: galleryThumbSize,
                        height: galleryThumbSize,
                      },
                    ]}
                    resizeMode="cover"
                  />
                ))}
              </View>
            </View>
          </View>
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
  mainSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 56,
    paddingBottom: 140,
  },
  contentContainer: {
    width: '100%',
    maxWidth: 1240,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.sectionPaddingHorizontal,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 36,
  },
  postsColumn: {
    flex: 2.15,
    gap: 36,
  },
  emptyCard: {
    padding: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    gap: 16,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  blogCard: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EDEDED',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
  },
  blogCardImage: {
    width: '100%',
    height: 380,
    backgroundColor: '#E5EAE5',
  },
  blogCardBody: {
    padding: 32,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 18,
    marginBottom: 14,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  metaAuthor: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  metaCategories: {
    fontSize: 13.5,
    color: '#2E8B2D',
    fontWeight: '500',
  },
  metaDividerTrack: {
    width: '100%',
    height: 1,
    backgroundColor: '#E5EAE5',
    marginBottom: 20,
    position: 'relative',
  },
  metaDividerGreen: {
    position: 'absolute',
    left: 0,
    top: -1,
    width: 34,
    height: 3,
    backgroundColor: '#1E7E22',
  },
  postTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0A2512',
    lineHeight: 33,
    marginBottom: 14,
  },
  postExcerpt: {
    fontSize: 14.5,
    lineHeight: 24,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  readMoreBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#1E7E22',
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 4,
  },
  readMoreText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0A2512',
    lineHeight: 36,
    marginBottom: 18,
  },
  detailPara: {
    fontSize: 14.5,
    lineHeight: 24,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  detailSection: {
    marginTop: 8,
  },
  sectionHr: {
    width: '100%',
    height: 1.5,
    backgroundColor: '#374151',
    opacity: 0.75,
    marginVertical: 18,
  },
  detailSubheading: {
    fontSize: 23,
    fontWeight: '800',
    color: '#0A2512',
    marginBottom: 14,
  },
  bulletsHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0A2512',
    marginTop: 4,
    marginBottom: 10,
  },
  bulletsList: {
    gap: 6,
    marginLeft: 14,
    marginBottom: 16,
  },
  bulletItem: {
    fontSize: 14.5,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  boldTakeaway: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0A2512',
    marginTop: 4,
    marginBottom: 6,
  },
  benefitsList: {
    gap: 8,
  },
  benefitBlock: {
    gap: 4,
  },
  benefitTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0A2512',
  },
  detailPhotosRow: {
    flexDirection: 'row',
    gap: 18,
    marginVertical: 22,
  },
  detailPhotoCard: {
    flex: 1,
    height: 200,
    borderRadius: 10,
    backgroundColor: '#E5EAE5',
  },
  tableBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 4,
    marginBottom: 12,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  tableCell: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRightWidth: 1,
    borderRightColor: '#F1F5F1',
  },
  tableHeaderText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0A2512',
    textAlign: 'center',
  },
  tableCellText: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    borderRightWidth: 1,
    borderRightColor: '#F1F5F1',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1E7E22',
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 4,
    gap: 8,
    marginTop: 20,
  },
  sidebarColumn: {
    width: 330,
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
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 14.5,
    color: COLORS.textPrimary,
  },
  searchBtn: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderLeftWidth: 1,
    borderLeftColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sidebarWidget: {
    gap: 10,
  },
  widgetTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0A2512',
  },
  widgetUnderline: {
    width: 28,
    height: 2,
    backgroundColor: '#1E7E22',
    marginBottom: 6,
  },
  listGroup: {
    gap: 4,
  },
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  catLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  catLabelActive: {
    color: COLORS.primaryGreen,
  },
  countBadge: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: '#1E7E22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  recentGroup: {
    gap: 14,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F1',
  },
  recentThumb: {
    width: 64,
    height: 64,
    borderRadius: 4,
    backgroundColor: '#E5EAE5',
  },
  recentInfo: {
    flex: 1,
    gap: 6,
  },
  recentTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0A2512',
    lineHeight: 19,
  },
  recentDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  recentDate: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  galleryThumb: {
    width: 103,
    height: 103,
    borderRadius: 6,
    backgroundColor: '#E5EAE5',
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
  mainSectionCompact: {
    paddingTop: 32,
    paddingBottom: 72,
  },
  contentContainerCompact: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    gap: 32,
  },
  postsColumnCompact: {
    flex: undefined,
    width: '100%',
    gap: 24,
  },
  blogCardImageCompact: {
    height: 220,
  },
  blogCardBodyCompact: {
    padding: 18,
  },
  postTitleCompact: {
    fontSize: 20,
    lineHeight: 27,
  },
  detailTitleCompact: {
    fontSize: 22,
    lineHeight: 29,
  },
  detailSubheadingCompact: {
    fontSize: 19,
  },
  detailPhotoCardCompact: {
    height: 150,
  },
  tableCellCompact: {
    paddingHorizontal: 8,
    fontSize: 12,
  },
  tableCellTextCompact: {
    paddingHorizontal: 8,
    fontSize: 12,
  },
  sidebarColumnCompact: {
    width: '100%',
  },
});
