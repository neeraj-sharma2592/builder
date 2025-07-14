import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { ExternalLink } from 'lucide-react';
import { Container, Section, Grid } from '../components/common/Layout';
import { Button } from '../components/common/Button';
import { useBrands } from '../hooks/useApi';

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

const BrandCard = styled.div<{ $logoUrl?: string }>`
  background: ${({ theme }) => theme.colors.surface};
  background-image: ${({ $logoUrl }) => $logoUrl ? `url(${$logoUrl})` : 'none'};
  background-size: 120px auto;
  background-repeat: no-repeat;
  background-position: center bottom 40px;
  position: relative;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  padding-bottom: 80px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
  transition: all 0.3s ease;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  
  /* Add overlay for better text readability */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.3);
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    z-index: 1;
    transition: all 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
    
    &::before {
      background: rgba(255, 255, 255, 0.4);
    }
  }
  
  > * {
    position: relative;
    z-index: 2;
  }
`;

const BrandName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 600;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text};
`;

const BrandDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const BrandActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: center;
  flex-wrap: wrap;
`;

const BrandStats = styled.div`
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

const BrandSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const BrandsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: brands = [], isLoading } = useBrands();

  const handleViewProducts = (brandName: string) => {
    navigate(`/products?brand=${encodeURIComponent(brandName)}`);
  };

  if (isLoading) {
    return (
      <Section>
        <Container>
          <div>Loading brands...</div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <PageHeader>
        <Container>
          <PageTitle>Our Trusted Brands</PageTitle>
          <PageDescription>
            We partner with the world's leading manufacturers to bring you 
            the best quality tools and building materials from trusted brands.
          </PageDescription>
        </Container>
      </PageHeader>

      <Section>
        <Container>
          <BrandStats>
            <div className="stat">
              <span className="number">{brands.length}</span>
              <span className="label">Trusted Brands</span>
            </div>
            <div className="stat">
              <span className="number">15+</span>
              <span className="label">Years Experience</span>
            </div>
          </BrandStats>

          <BrandSection>
            <h2>Our Brands</h2>
            <Grid columns={4} gap="2rem">
              {brands.map(brand => (
                <BrandCard 
                  key={brand.id}
                  $logoUrl={brand.logo}
                >
                  <BrandName>{brand.name}</BrandName>
                  <BrandDescription>{brand.description}</BrandDescription>
                  <BrandActions>
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      onClick={() => handleViewProducts(brand.name)}
                    >
                      View Products
                    </Button>
                    {brand.website && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(brand.website, '_blank')}
                      >
                        <ExternalLink size={16} />
                      </Button>
                    )}
                  </BrandActions>
                </BrandCard>
              ))}
            </Grid>
          </BrandSection>
        </Container>
      </Section>
    </>
  );
};
