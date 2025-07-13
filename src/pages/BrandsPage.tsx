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

const BrandCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const BrandLogo = styled.img`
  max-width: 150px;
  max-height: 80px;
  width: auto;
  height: auto;
  margin: 0 auto ${({ theme }) => theme.spacing.md};
  display: block;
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

const FeaturedBadge = styled.span`
  position: absolute;
  top: ${({ theme }) => theme.spacing.sm};
  right: ${({ theme }) => theme.spacing.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  text-transform: uppercase;
`;

const BrandCardContainer = styled.div`
  position: relative;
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
  const [logoErrors, setLogoErrors] = React.useState<Record<string, boolean>>({});

  const handleViewProducts = (brandName: string) => {
    navigate(`/products?brand=${encodeURIComponent(brandName)}`);
  };

  const handleLogoError = (brandId: string) => {
    if (!logoErrors[brandId]) {
      setLogoErrors(prev => ({ ...prev, [brandId]: true }));
    }
  };

  const featuredBrands = brands.filter(brand => brand.featured);
  const otherBrands = brands.filter(brand => !brand.featured);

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
              <span className="number">{featuredBrands.length}</span>
              <span className="label">Featured Partners</span>
            </div>
            <div className="stat">
              <span className="number">15+</span>
              <span className="label">Years Experience</span>
            </div>
          </BrandStats>

          {featuredBrands.length > 0 && (
            <BrandSection>
              <h2>Featured Partners</h2>
              <Grid columns={3} gap="2rem">
                {featuredBrands.map(brand => (
                  <BrandCardContainer key={brand.id}>
                    <BrandCard>
                      <FeaturedBadge>Featured</FeaturedBadge>
                      <BrandLogo 
                        src={logoErrors[brand.id] ? 'https://via.placeholder.com/200x100/f3f4f6/9ca3af?text=Brand+Logo' : brand.logo}
                        alt={brand.name}
                        onError={() => handleLogoError(brand.id)}
                      />
                      <BrandName>{brand.name}</BrandName>
                      <BrandDescription>{brand.description}</BrandDescription>
                      <BrandActions>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleViewProducts(brand.name)}
                        >
                          View Products
                        </Button>
                        {brand.website && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(brand.website, '_blank')}
                          >
                            <ExternalLink size={16} />
                            Website
                          </Button>
                        )}
                      </BrandActions>
                    </BrandCard>
                  </BrandCardContainer>
                ))}
              </Grid>
            </BrandSection>
          )}

          {otherBrands.length > 0 && (
            <BrandSection>
              <h2>All Brands</h2>
              <Grid columns={4} gap="2rem">
                {otherBrands.map(brand => (
                  <BrandCard key={brand.id}>
                    <BrandLogo 
                      src={logoErrors[brand.id] ? 'https://via.placeholder.com/200x100/f3f4f6/9ca3af?text=Brand+Logo' : brand.logo}
                      alt={brand.name}
                      onError={() => handleLogoError(brand.id)}
                    />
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
          )}
        </Container>
      </Section>
    </>
  );
};
