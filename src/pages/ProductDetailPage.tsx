import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, Share2, Check, Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { mockApi } from '../services/mockApi';
import { Button } from '../components/common/Button';
import type { Product } from '../types';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  padding-top: 80px;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const BackButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: ${props => props.theme.colors.text};
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 2rem;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageSection = styled.div`
  position: relative;
`;

const MainImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const ImageGallery = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const ThumbnailImage = styled.img<{ active?: boolean }>`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid ${props => props.active ? props.theme.colors.primary : 'transparent'};
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
  }
`;

const ProductInfo = styled.div`
  padding: 1rem 0;
`;

const Category = styled.span`
  color: ${props => props.theme.colors.primary};
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ProductTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin: 1rem 0;
  color: ${props => props.theme.colors.text};
  line-height: 1.2;
  
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: 2rem;
  }
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Price = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin: 1.5rem 0;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 2rem;
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const IconButton = styled(motion.button)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 2px solid ${props => props.theme.colors.border};
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.primary};
  }
`;

const StockStatus = styled.div<{ inStock: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.inStock ? props.theme.colors.success : props.theme.colors.error};
  font-weight: 500;
  margin-bottom: 2rem;
`;

const SpecificationsSection = styled.div`
  margin-top: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.text};
`;

const SpecTable = styled.div`
  display: grid;
  gap: 1rem;
`;

const SpecRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  padding: 1rem;
  background: ${props => props.theme.colors.background};
  border-radius: 8px;
  border: 1px solid ${props => props.theme.colors.border};
`;

const SpecLabel = styled.span`
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const SpecValue = styled.span`
  color: ${props => props.theme.colors.textSecondary};
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  font-size: 1.1rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 4rem 2rem;
`;

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [mainImageError, setMainImageError] = React.useState(false);
  const [thumbnailErrors, setThumbnailErrors] = React.useState<Record<number, boolean>>({});

  const { data: product, isLoading, error } = useQuery<Product | null>({
    queryKey: ['product', id],
    queryFn: () => mockApi.getProduct(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <ProductDetailContainer>
        <Container>
          <LoadingContainer>Loading product details...</LoadingContainer>
        </Container>
      </ProductDetailContainer>
    );
  }

  if (error || !product) {
    return (
      <ProductDetailContainer>
        <Container>
          <ErrorContainer>
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/products')} style={{ marginTop: '1rem' }}>
              Back to Products
            </Button>
          </ErrorContainer>
        </Container>
      </ProductDetailContainer>
    );
  }

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <ProductDetailContainer>
      <Container>
        <BackButton
          onClick={() => navigate(-1)}
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} />
          Back
        </BackButton>

        <ProductGrid>
          <ImageSection>
            <MainImage 
              src={mainImageError ? 'https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=Product+Image' : images[selectedImage]}
              alt={product.name}
              onError={() => {
                if (!mainImageError) {
                  setMainImageError(true);
                }
              }}
            />
            {images.length > 1 && (
              <ImageGallery>
                {images.map((image, index) => (
                  <ThumbnailImage
                    key={index}
                    src={thumbnailErrors[index] ? 'https://via.placeholder.com/80x80/f3f4f6/9ca3af?text=Thumb' : image}
                    alt={`${product.name} ${index + 1}`}
                    active={selectedImage === index}
                    onClick={() => setSelectedImage(index)}
                    onError={() => {
                      if (!thumbnailErrors[index]) {
                        setThumbnailErrors(prev => ({ ...prev, [index]: true }));
                      }
                    }}
                  />
                ))}
              </ImageGallery>
            )}
          </ImageSection>

          <ProductInfo>
            <Category>{product.category.replace('-', ' ')}</Category>
            <ProductTitle>{product.name}</ProductTitle>
            
            <Rating>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} fill="#fbbf24" color="#fbbf24" />
              ))}
              <span style={{ marginLeft: '0.5rem', color: '#666' }}>(4.8)</span>
            </Rating>

            <Price>AED {product.price.toFixed(2)}</Price>

            <Description>{product.description}</Description>

            <StockStatus inStock={product.inStock}>
              <Check size={16} />
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </StockStatus>

            <ActionsContainer>
              <Button 
                variant="primary" 
                style={{ flex: 1 }}
                disabled={!product.inStock}
              >
                <ShoppingCart size={20} />
                Add to Cart
              </Button>
              <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Heart size={20} />
              </IconButton>
              <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Share2 size={20} />
              </IconButton>
            </ActionsContainer>
          </ProductInfo>
        </ProductGrid>

        {product.specifications && (
          <SpecificationsSection>
            <SectionTitle>Specifications</SectionTitle>
            <SpecTable>
              {Object.entries(product.specifications).map(([key, value]) => (
                <SpecRow key={key}>
                  <SpecLabel>{key}</SpecLabel>
                  <SpecValue>{value}</SpecValue>
                </SpecRow>
              ))}
            </SpecTable>
          </SpecificationsSection>
        )}
      </Container>
    </ProductDetailContainer>
  );
};

export default ProductDetailPage;
