import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { Filter, Grid as GridIcon, List } from 'lucide-react';
import { Container, Section, Grid, FlexBox } from '../components/common/Layout';
import { ProductCard } from '../components/common/ProductCard';
import { Button } from '../components/common/Button';
import { useProducts, useCategories } from '../hooks/useApi';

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
`;

const PageDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ProductsContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 280px;
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  height: fit-content;
  position: sticky;
  top: 100px;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    position: static;
  }
`;

const FilterSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const FilterList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FilterItem = styled.li`
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const FilterCheckbox = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: color 0.2s;
  
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
  
  input {
    accent-color: ${({ theme }) => theme.colors.primary};
  }
`;

const MainContent = styled.div`
  flex: 1;
`;

const ProductsHeader = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const ProductsCount = styled.div`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const ViewToggle = styled.div`
  display: flex;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
`;

const ViewButton = styled.button<{ active: boolean }>`
  background: ${({ active, theme }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ active, theme }) => active ? theme.colors.white : theme.colors.textSecondary};
  border: none;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`;

const SortSelect = styled.select`
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const NoProducts = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.textSecondary};
  
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.xl};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
`;

export const ProductsPage: React.FC = () => {
  const { categorySlug } = useParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('name');
  const [filters, setFilters] = useState({
    brands: [] as string[],
    priceRange: { min: 0, max: 1000 },
    inStock: false
  });

  const { data: products = [], isLoading } = useProducts(categorySlug);
  const { data: categories = [] } = useCategories();

  const currentCategory = categories.find(cat => cat.slug === categorySlug);

  const handleFilterChange = (type: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const filteredProducts = products.filter(product => {
    if (filters.inStock && !product.inStock) return false;
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) return false;
    // Skip price filtering if product doesn't have a price or filtering is disabled
    if (product.price && (product.price < filters.priceRange.min || product.price > filters.priceRange.max)) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        // Products without price go to the end
        if (!a.price && !b.price) return 0;
        if (!a.price) return 1;
        if (!b.price) return -1;
        return a.price - b.price;
      case 'price-high':
        // Products without price go to the end
        if (!a.price && !b.price) return 0;
        if (!a.price) return 1;
        if (!b.price) return -1;
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const brands = [...new Set(products.map(p => p.brand))];

  return (
    <>
      <PageHeader>
        <Container>
          <PageTitle>
            {currentCategory ? currentCategory.name : 'All Products'}
          </PageTitle>
          <PageDescription>
            {currentCategory 
              ? currentCategory.description 
              : 'Browse our complete range of building materials and tools'
            }
          </PageDescription>
        </Container>
      </PageHeader>

      <Section>
        <Container>
          <ProductsContainer>
            <Sidebar>
              <FilterSection>
                <h3>
                  <Filter size={20} style={{ marginRight: '8px' }} />
                  Filters
                </h3>
              </FilterSection>

              <FilterSection>
                <h3>Brands</h3>
                <FilterList>
                  {brands.map(brand => (
                    <FilterItem key={brand}>
                      <FilterCheckbox>
                        <input
                          type="checkbox"
                          checked={filters.brands.includes(brand)}
                          onChange={(e) => {
                            const newBrands = e.target.checked
                              ? [...filters.brands, brand]
                              : filters.brands.filter(b => b !== brand);
                            handleFilterChange('brands', newBrands);
                          }}
                        />
                        {brand}
                      </FilterCheckbox>
                    </FilterItem>
                  ))}
                </FilterList>
              </FilterSection>

              <FilterSection>
                <h3>Availability</h3>
                <FilterCheckbox>
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                  />
                  In Stock Only
                </FilterCheckbox>
              </FilterSection>

              <FilterSection>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setFilters({
                    brands: [],
                    priceRange: { min: 0, max: 1000 },
                    inStock: false
                  })}
                >
                  Clear Filters
                </Button>
              </FilterSection>
            </Sidebar>

            <MainContent>
              <ProductsHeader>
                <ProductsCount>
                  Showing {sortedProducts.length} of {products.length} products
                </ProductsCount>
                
                <FlexBox gap="1rem" align="center">
                  <SortSelect
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="name">Sort by Name</option>
                  </SortSelect>
                  
                  <ViewToggle>
                    <ViewButton
                      active={viewMode === 'grid'}
                      onClick={() => setViewMode('grid')}
                    >
                      <GridIcon size={16} />
                      Grid
                    </ViewButton>
                    <ViewButton
                      active={viewMode === 'list'}
                      onClick={() => setViewMode('list')}
                    >
                      <List size={16} />
                      List
                    </ViewButton>
                  </ViewToggle>
                </FlexBox>
              </ProductsHeader>

              {isLoading ? (
                <div>Loading products...</div>
              ) : sortedProducts.length > 0 ? (
                <Grid columns={viewMode === 'grid' ? 3 : 1} gap="2rem">
                  {sortedProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </Grid>
              ) : (
                <NoProducts>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or browse other categories.</p>
                </NoProducts>
              )}
            </MainContent>
          </ProductsContainer>
        </Container>
      </Section>
    </>
  );
};
