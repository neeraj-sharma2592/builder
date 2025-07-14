import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import type { Product } from '../../types';
import { Button } from './Button';
import { Card } from './Layout';

const ProductCardContainer = styled(motion.div)`
  height: 100%;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ProductTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  line-height: 1.3;
`;

const ProductDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProductPrice = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ProductBrand = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const StockStatus = styled.div<{ inStock: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 500;
  color: ${({ inStock, theme }) => inStock ? theme.colors.success : theme.colors.error};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <ProductCardContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card>
        <ProductImage 
          src={imageError ? 'https://via.placeholder.com/400x200/f3f4f6/9ca3af?text=Product+Image' : product.image}
          alt={product.name}
          onError={() => {
            if (!imageError) {
              setImageError(true);
            }
          }}
        />
        <ProductBrand>{product.brand}</ProductBrand>
        <ProductTitle>{product.name}</ProductTitle>
        <ProductDescription>{product.description}</ProductDescription>
        {product.price && (
          <ProductPrice>AED {product.price.toFixed(2)}</ProductPrice>
        )}
        <StockStatus inStock={product.inStock}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </StockStatus>
        <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
          <Button 
            fullWidth 
            disabled={!product.inStock}
          >
            View Details
          </Button>
        </Link>
      </Card>
    </ProductCardContainer>
  );
};
