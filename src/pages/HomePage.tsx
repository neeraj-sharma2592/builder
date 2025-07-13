import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Container, Section, Grid } from '../components/common/Layout';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/common/ProductCard';
import { CategoryCard } from '../components/common/CategoryCard';
import { useHeroSlides, useFeaturedProducts, useFeaturedCategories, useFeatures, useFeaturedBrands } from '../hooks/useApi';

const HeroSection = styled.section`
  position: relative;
  height: 500px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 600px;
  }
`;

const HeroSlide = styled(motion.div)<{ backgroundImage: string }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${({ backgroundImage }) => backgroundImage});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
`;

const HeroContent = styled.div`
  color: ${({ theme }) => theme.colors.white};
  max-width: 500px;
  
  h1 {
    font-size: ${({ theme }) => theme.fontSizes.xxxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    line-height: 1.2;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
      font-size: 3.5rem;
    }
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    opacity: 0.9;
  }
`;

const HeroNavigation = styled.div`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.lg};
  right: ${({ theme }) => theme.spacing.lg};
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const HeroNavButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: ${({ theme }) => theme.colors.white};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const HeroIndicators = styled.div`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.lg};
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const HeroIndicator = styled.button<{ active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  border: none;
  background: ${({ active, theme }) => 
    active ? theme.colors.white : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  transition: all 0.2s;
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: 700;
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.text};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.5rem;
  }
`;

const SectionDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.white};
`;

const FeatureTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 600;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.text};
`;

const FeatureDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const BrandSection = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl} 0;
`;

const BrandGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  align-items: center;
`;

const BrandLogo = styled.img`
  max-width: 120px;
  max-height: 60px;
  width: auto;
  height: auto;
  margin: 0 auto;
  display: block;
  filter: grayscale(100%);
  opacity: 0.7;
  transition: all 0.3s ease;
  
  &:hover {
    filter: grayscale(0%);
    opacity: 1;
    transform: scale(1.1);
  }
`;

const ViewAllButton = styled.div`
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

export const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [brandLogoErrors, setBrandLogoErrors] = React.useState<Record<string, boolean>>({});
  const navigate = useNavigate();
  
  const { data: heroSlides = [] } = useHeroSlides();
  const { data: featuredProducts = [] } = useFeaturedProducts();
  const { data: featuredCategories = [] } = useFeaturedCategories();
  const { data: features = [] } = useFeatures();
  const { data: featuredBrands = [] } = useFeaturedBrands();

  const handleBrandLogoError = (brandId: string) => {
    if (!brandLogoErrors[brandId]) {
      setBrandLogoErrors(prev => ({ ...prev, [brandId]: true }));
    }
  };

  useEffect(() => {
    if (heroSlides.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleCategoryClick = (slug: string) => {
    navigate(`/categories/${slug}`);
  };

  return (
    <>
      {/* Hero Section */}
      <HeroSection>
        <AnimatePresence mode="wait">
          {heroSlides.map((slide, index) => (
            index === currentSlide && (
              <HeroSlide
                key={slide.id}
                backgroundImage={slide.image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Container>
                  <HeroContent>
                    <motion.h1
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {slide.subtitle}
                    </motion.p>
                    {slide.ctaText && slide.ctaLink && (
                      <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={() => navigate(slide.ctaLink!)}
                        >
                          {slide.ctaText}
                          <ArrowRight size={20} />
                        </Button>
                      </motion.div>
                    )}
                  </HeroContent>
                </Container>
              </HeroSlide>
            )
          ))}
        </AnimatePresence>
        
        {heroSlides.length > 1 && (
          <>
            <HeroNavigation>
              <HeroNavButton onClick={prevSlide}>
                <ChevronLeft size={24} />
              </HeroNavButton>
              <HeroNavButton onClick={nextSlide}>
                <ChevronRight size={24} />
              </HeroNavButton>
            </HeroNavigation>
            
            <HeroIndicators>
              {heroSlides.map((_, index) => (
                <HeroIndicator
                  key={index}
                  active={index === currentSlide}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </HeroIndicators>
          </>
        )}
      </HeroSection>

      {/* Features Section */}
      <Section>
        <Container>
          <SectionTitle>Why Choose APEX Gulf Building?</SectionTitle>
          <SectionDescription>
            We provide the highest quality building materials and exceptional service 
            to construction professionals across the UAE.
          </SectionDescription>
          <FeatureGrid>
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureIcon>
                  {/* You can add actual icons here based on feature.icon */}
                  ⭐
                </FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Container>
      </Section>

      {/* Featured Categories */}
      <Section>
        <Container>
          <SectionTitle>Shop by Category</SectionTitle>
          <SectionDescription>
            Explore our comprehensive range of building materials and tools 
            organized by category for easy browsing.
          </SectionDescription>
          <Grid columns={3} gap="2rem">
            {featuredCategories.slice(0, 6).map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onClick={handleCategoryClick}
              />
            ))}
          </Grid>
          <ViewAllButton>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/categories')}
            >
              View All Categories
              <ArrowRight size={20} />
            </Button>
          </ViewAllButton>
        </Container>
      </Section>

      {/* Featured Products */}
      <Section>
        <Container>
          <SectionTitle>Featured Products</SectionTitle>
          <SectionDescription>
            Discover our most popular and highly-rated products from leading brands.
          </SectionDescription>
          <Grid columns={3} gap="2rem">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </Grid>
          <ViewAllButton>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/products')}
            >
              View All Products
              <ArrowRight size={20} />
            </Button>
          </ViewAllButton>
        </Container>
      </Section>

      {/* Trusted Brands */}
      <BrandSection>
        <Container>
          <SectionTitle>Trusted Brands</SectionTitle>
          <SectionDescription>
            We partner with the world's leading manufacturers to bring you 
            the best quality tools and materials.
          </SectionDescription>
          <BrandGrid>
            {featuredBrands.map((brand) => (
              <BrandLogo
                key={brand.id}
                src={brandLogoErrors[brand.id] ? 'https://via.placeholder.com/200x100/f3f4f6/9ca3af?text=Brand+Logo' : brand.logo}
                alt={brand.name}
                onError={() => handleBrandLogoError(brand.id)}
              />
            ))}
          </BrandGrid>
          <ViewAllButton>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/brands')}
            >
              View All Brands
              <ArrowRight size={20} />
            </Button>
          </ViewAllButton>
        </Container>
      </BrandSection>
    </>
  );
};
