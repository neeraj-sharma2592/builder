import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import type { Category } from '../../types';
import { Card } from './Layout';

const CategoryCardContainer = styled(motion.div)`
  height: 100%;
  cursor: pointer;
`;

const CategoryImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const CategoryTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
`;

const CategoryDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  line-height: 1.5;
`;

const ProductCount = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 500;
`;

interface CategoryCardProps {
  category: Category;
  onClick: (slug: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <CategoryCardContainer
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      onClick={() => onClick(category.slug)}
    >
      <Card>
        <CategoryImage 
          src={imageError ? 'https://via.placeholder.com/400x150/e5e5e5/9ca3af?text=Category+Image' : category.image}
          alt={category.name}
          onError={() => {
            if (!imageError) {
              setImageError(true);
            }
          }}
        />
        <CategoryTitle>{category.name}</CategoryTitle>
        <CategoryDescription>{category.description}</CategoryDescription>
        <ProductCount>{category.productCount} Products</ProductCount>
      </Card>
    </CategoryCardContainer>
  );
};
