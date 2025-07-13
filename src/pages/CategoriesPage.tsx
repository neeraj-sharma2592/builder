import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Section, Grid } from '../components/common/Layout';
import { CategoryCard } from '../components/common/CategoryCard';
import { useCategories } from '../hooks/useApi';

const PageHeader = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  text-align: center;
`;

const PageDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
`;

const CategoryStats = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  
  .stat {
    display: inline-block;
    margin: 0 ${({ theme }) => theme.spacing.lg};
    
    .number {
      font-size: ${({ theme }) => theme.fontSizes.xxxl};
      font-weight: 700;
      color: ${({ theme }) => theme.colors.primary};
      display: block;
    }
    
    .label {
      font-size: ${({ theme }) => theme.fontSizes.sm};
      color: ${({ theme }) => theme.colors.textSecondary};
      text-transform: uppercase;
      letter-spacing: 1px;
    }
  }
`;

const CategorySection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const CategoriesPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: categories = [], isLoading } = useCategories();

  const handleCategoryClick = (slug: string) => {
    navigate(`/categories/${slug}`);
  };

  const featuredCategories = categories.filter(cat => cat.featured);
  const otherCategories = categories.filter(cat => !cat.featured);
  const totalProducts = categories.reduce((sum, cat) => sum + cat.productCount, 0);

  if (isLoading) {
    return (
      <Section>
        <Container>
          <div>Loading categories...</div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <PageHeader>
        <Container>
          <PageTitle>Product Categories</PageTitle>
          <PageDescription>
            Explore our comprehensive range of building materials and tools 
            organized by category for easy browsing and selection.
          </PageDescription>
        </Container>
      </PageHeader>

      <Section>
        <Container>
          <CategoryStats>
            <div className="stat">
              <span className="number">{categories.length}</span>
              <span className="label">Categories</span>
            </div>
            <div className="stat">
              <span className="number">{totalProducts}</span>
              <span className="label">Products</span>
            </div>
            <div className="stat">
              <span className="number">{featuredCategories.length}</span>
              <span className="label">Featured</span>
            </div>
          </CategoryStats>

          {featuredCategories.length > 0 && (
            <CategorySection>
              <h2>Featured Categories</h2>
              <Grid columns={3} gap="2rem">
                {featuredCategories.map(category => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    onClick={handleCategoryClick}
                  />
                ))}
              </Grid>
            </CategorySection>
          )}

          {otherCategories.length > 0 && (
            <CategorySection>
              <h2>All Categories</h2>
              <Grid columns={4} gap="2rem">
                {otherCategories.map(category => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    onClick={handleCategoryClick}
                  />
                ))}
              </Grid>
            </CategorySection>
          )}
        </Container>
      </Section>
    </>
  );
};
