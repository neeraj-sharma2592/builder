import { useQuery } from '@tanstack/react-query';
import { mockApi } from '../services/mockApi';

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: mockApi.getCategories,
  });
};

export const useFeaturedCategories = () => {
  return useQuery({
    queryKey: ['categories', 'featured'],
    queryFn: mockApi.getFeaturedCategories,
  });
};

export const useProducts = (categorySlug?: string) => {
  return useQuery({
    queryKey: ['products', categorySlug],
    queryFn: () => mockApi.getProducts(categorySlug),
  });
};

export const useFeaturedProducts = () => {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: mockApi.getFeaturedProducts,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => mockApi.getProduct(id),
    enabled: !!id,
  });
};

export const useBrands = () => {
  return useQuery({
    queryKey: ['brands'],
    queryFn: mockApi.getBrands,
  });
};

export const useFeaturedBrands = () => {
  return useQuery({
    queryKey: ['brands', 'featured'],
    queryFn: mockApi.getFeaturedBrands,
  });
};

export const useHeroSlides = () => {
  return useQuery({
    queryKey: ['hero-slides'],
    queryFn: mockApi.getHeroSlides,
  });
};

export const useFeatures = () => {
  return useQuery({
    queryKey: ['features'],
    queryFn: mockApi.getFeatures,
  });
};

export const useSiteConfig = () => {
  return useQuery({
    queryKey: ['site-config'],
    queryFn: mockApi.getSiteConfig,
  });
};
