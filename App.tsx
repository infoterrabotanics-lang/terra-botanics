import React, { ComponentRef, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AboutSection } from './src/components/AboutSection';
import { AboutUsPage } from './src/components/AboutUsPage';
import { BlogPage } from './src/components/BlogPage';
import { BlogSection } from './src/components/BlogSection';
import { ContactUsPage } from './src/components/ContactUsPage';
import { HeroSection } from './src/components/HeroSection';
import { MyAccountPage } from './src/components/MyAccountPage';
import { Navbar } from './src/components/Navbar';
import { ProductDetailPage } from './src/components/ProductDetailPage';
import { ProjectsCarouselSection } from './src/components/ProjectsCarouselSection';
import { ServicesSection } from './src/components/ServicesSection';
import { ShopPage } from './src/components/ShopPage';
import { TopSellingSection } from './src/components/TopSellingSection';
import { getShopProduct, ShopCategory } from './src/data/shopData';
import { COLORS } from './src/theme/colors';

export default function App() {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [currentPage, setCurrentPage] = useState<
    'home' | 'about' | 'account' | 'contact' | 'blog' | 'products' | 'product'
  >('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [shopCategory, setShopCategory] = useState<ShopCategory | null>(null);
  const [scrollY, setScrollY] = useState<number>(0);
  const [viewportHeight, setViewportHeight] = useState<number>(800);
  const pendingCallScroll = useRef(false);
  const selectedProduct = selectedProductId
    ? getShopProduct(selectedProductId)
    : null;

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const openProduct = (productId: string) => {
    setSelectedProductId(productId);
    setActiveNavId('products');
    setCurrentPage('product');
    scrollToTop();
  };

  const openContactCall = () => {
    pendingCallScroll.current = true;
    setActiveNavId('contact');
    setCurrentPage('contact');
  };

  const handleSelectNav = (id: string) => {
    setActiveNavId(id);
    if (id === 'about') {
      setCurrentPage('about');
      scrollToTop();
      return;
    }
    if (id === 'account') {
      setCurrentPage('account');
      scrollToTop();
      return;
    }
    if (id === 'contact') {
      setCurrentPage('contact');
      scrollToTop();
      return;
    }
    if (id === 'blog') {
      setCurrentPage('blog');
      scrollToTop();
      return;
    }
    if (id === 'products') {
      setShopCategory(null);
      setCurrentPage('products');
      scrollToTop();
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      }, 50);
      return;
    }

    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}
        onLayout={(e) => setViewportHeight(e.nativeEvent.layout.height)}
      >
        {currentPage === 'about' ? (
          <AboutUsPage
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onScrollToTop={scrollToTop}
            scrollY={scrollY}
            viewportHeight={viewportHeight}
          />
        ) : currentPage === 'account' ? (
          <MyAccountPage
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onScrollToTop={scrollToTop}
          />
        ) : currentPage === 'contact' ? (
          <ContactUsPage
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onScrollToTop={scrollToTop}
            onCallSectionLayout={(y) => {
              if (!pendingCallScroll.current) {
                return;
              }
              pendingCallScroll.current = false;
              scrollRef.current?.scrollTo({
                y: Math.max(0, y - 88),
                animated: true,
              });
            }}
          />
        ) : currentPage === 'blog' ? (
          <BlogPage
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onScrollToTop={scrollToTop}
          />
        ) : currentPage === 'products' ? (
          <ShopPage
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onScrollToTop={scrollToTop}
            onOpenProduct={(product) => openProduct(product.id)}
            initialCategory={shopCategory}
          />
        ) : currentPage === 'product' && selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            activeNavId={activeNavId}
            onSelectNav={handleSelectNav}
            onOpenCategory={(category) => {
              setShopCategory(category);
              setActiveNavId('products');
              setCurrentPage('products');
              scrollToTop();
            }}
            onContactForPrice={openContactCall}
            onScrollToTop={scrollToTop}
          />
        ) : (
          <>
            <HeroSection
              activeNavId={activeNavId}
              onSelectNav={handleSelectNav}
              onContactPress={() => handleSelectNav('contact')}
              onShopNowPress={() => handleSelectNav('products')}
            />

            <AboutSection onAboutLinkPress={() => handleSelectNav('about')} />

            <TopSellingSection
              onScrollToTop={() => handleSelectNav('home')}
              onOpenProduct={openProduct}
            />

            <ServicesSection />

            <ProjectsCarouselSection />

            <BlogSection
              onSelectNav={handleSelectNav}
              onMoreArticlesPress={() => handleSelectNav('blog')}
              onGetQuotePress={() => handleSelectNav('contact')}
              onReadMorePress={() => handleSelectNav('about')}
              onScrollToTop={() => handleSelectNav('home')}
            />
          </>
        )}
      </ScrollView>

      {scrollY > 100 ? (
        <Navbar
          sticky
          activeNavId={activeNavId}
          onSelectNav={handleSelectNav}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
