export interface Product {
  id: string;
  name: string;
  description: string;
  price?: number;
  image: string;
  category: string;
  brand: string;
  inStock: boolean;
  featured: boolean;
  specifications?: Record<string, string>;
  gallery?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  featured: boolean;
  parentId?: string;
  subcategories?: Category[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  website?: string;
  featured: boolean;
}

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  children?: NavigationItem[];
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  workingHours: string;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  logo: string;
  contactInfo: ContactInfo;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}
