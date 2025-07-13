import type { Product, Category, Brand, HeroSlide, Feature, SiteConfig } from '../types';

// Mock data
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Power Tools',
    slug: 'power-tools',
    description: 'Professional power tools including rotary hammers, grinders, drills, and cutting equipment for construction and industrial applications',
    image: 'https://via.placeholder.com/400x150/ff6b35/ffffff?text=Power+Tools',
    productCount: 6,
    featured: true
  },
  {
    id: '2',
    name: 'Hand Tools',
    slug: 'hand-tools',
    description: 'High-quality hand tools including pliers, screwdrivers, hammers, and utility knives for precision work and general applications',
    image: 'https://via.placeholder.com/400x150/4a90e2/ffffff?text=Hand+Tools',
    productCount: 4,
    featured: true
  },
  {
    id: '3',
    name: 'Safety Products',
    slug: 'safety-products',
    description: 'Complete range of personal protective equipment including helmets, gloves, safety shoes, and high-visibility clothing',
    image: 'https://via.placeholder.com/400x150/f5a623/ffffff?text=Safety+Products',
    productCount: 4,
    featured: true
  },
  {
    id: '4',
    name: 'Plumbing Products',
    slug: 'plumbing-products',
    description: 'Comprehensive plumbing solutions including pipes, fittings, valves, and drainage systems for residential and commercial use',
    image: 'https://via.placeholder.com/400x150/7ed321/ffffff?text=Plumbing+Products',
    productCount: 3,
    featured: true
  },
  {
    id: '5',
    name: 'Welding Products',
    slug: 'welding-products',
    description: 'Professional welding equipment including MIG welders, TIG torches, welding helmets, and accessories for metal fabrication',
    image: 'https://via.placeholder.com/400x150/d0021b/ffffff?text=Welding+Products',
    productCount: 3,
    featured: true
  },
  {
    id: '6',
    name: 'Adhesives And Lubricants',
    slug: 'adhesives-lubricants',
    description: 'Industrial adhesives, sealants, and lubricants for bonding, sealing, and maintenance applications',
    image: 'https://via.placeholder.com/400x150/bd10e0/ffffff?text=Adhesives+%26+Lubricants',
    productCount: 2,
    featured: true
  },
  {
    id: '7',
    name: 'Hardware And Sanitary',
    slug: 'hardware-sanitary',
    description: 'Bathroom and kitchen fixtures including faucets, shower systems, sinks, and sanitary hardware',
    image: 'https://via.placeholder.com/400x150/50e3c2/ffffff?text=Hardware+%26+Sanitary',
    productCount: 3,
    featured: false
  },
  {
    id: '8',
    name: 'Paint Supplies',
    slug: 'paint-supplies',
    description: 'Complete painting solutions including primers, paints, brushes, rollers, and surface preparation products',
    image: 'https://via.placeholder.com/400x150/b8e986/ffffff?text=Paint+Supplies',
    productCount: 2,
    featured: false
  },
  {
    id: '9',
    name: 'Electrical Products',
    slug: 'electrical-products',
    description: 'Electrical supplies including cables, circuit breakers, switches, and wiring accessories for electrical installations',
    image: 'https://via.placeholder.com/400x150/f8e71c/000000?text=Electrical+Products',
    productCount: 2,
    featured: false
  },
  {
    id: '10',
    name: 'Waterproofing Products',
    slug: 'waterproofing-products',
    description: 'Professional waterproofing solutions including membranes, sealants, and coatings for building protection',
    image: 'https://via.placeholder.com/400x150/9013fe/ffffff?text=Waterproofing+Products',
    productCount: 1,
    featured: false
  }
];

export const mockProducts: Product[] = [
  // Power Tools - Bosch
  {
    id: '1',
    name: 'Bosch GBH 5-40 DCE Professional SDS-MAX Rotary Hammer',
    description: 'The Fast All-Rounder with Vibration Control. Equipped with a 1150 W motor and powerful hammer mechanism for fastest drilling rate in its class.',
    price: 899.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GBH+5-40+DCE',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: true,
    specifications: {
      'Power': '1150W',
      'Impact Energy': '8.8J',
      'Chuck Type': 'SDS-MAX',
      'Weight': '6.8kg',
      'Vibration Control': 'Yes',
      'Drilling Vibration': '10 m/s²',
      'Chiseling Vibration': '8 m/s²'
    },
    gallery: [
      'https://via.placeholder.com/400x400/ff6b35/ffffff?text=Bosch+GBH+5-40+DCE',
      'https://via.placeholder.com/400x400/ff6b35/ffffff?text=Bosch+GBH+5-40+DCE+Side',
      'https://via.placeholder.com/400x400/ff6b35/ffffff?text=Bosch+GBH+5-40+DCE+Detail'
    ]
  },
  {
    id: '2',
    name: 'Bosch GAS 12-25 PL Professional Wet Dry Vacuum',
    description: 'Professional wet and dry vacuum cleaner with powerful suction for construction and workshop use',
    price: 299.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GAS+12-25+PL',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: false,
    specifications: {
      'Power': '1200W',
      'Tank Capacity': '25L',
      'Type': 'Wet/Dry',
      'Auto Start': 'Yes'
    }
  },
  {
    id: '3',
    name: 'Bosch GBH 180 Li Cordless Rotary Hammer',
    description: 'Lightweight cordless rotary hammer for drilling and chiseling applications',
    price: 399.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GBH+180+Li',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: true,
    specifications: {
      'Voltage': '18V',
      'Chuck Type': 'SDS-Plus',
      'Impact Energy': '1.7J',
      'Weight': '2.2kg'
    }
  },
  {
    id: '4',
    name: 'Bosch GBL 620 Professional Air Blower',
    description: 'Powerful air blower for cleaning work areas and removing debris',
    price: 159.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GBL+620',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: false,
    specifications: {
      'Power': '620W',
      'Air Speed': '240 km/h',
      'Air Volume': '3.5 m³/min',
      'Weight': '1.9kg'
    }
  },
  {
    id: '5',
    name: 'Bosch GCO 220 Professional Cut-Off Machine',
    description: 'Heavy-duty cut-off machine for cutting metal and masonry materials',
    price: 249.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GCO+220',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: false,
    specifications: {
      'Power': '2200W',
      'Disc Diameter': '355mm',
      'Cutting Depth': '125mm',
      'Weight': '16kg'
    }
  },
  {
    id: '6',
    name: 'Bosch GGS 28 C Professional Straight Grinder',
    description: 'Precision straight grinder for detailed grinding and polishing work',
    price: 189.99,
    image: 'https://via.placeholder.com/400x300/ff6b35/ffffff?text=Bosch+GGS+28+C',
    category: 'power-tools',
    brand: 'Bosch',
    inStock: true,
    featured: false,
    specifications: {
      'Power': '650W',
      'Collet Size': '6mm',
      'No-load Speed': '28000 rpm',
      'Weight': '1.5kg'
    }
  },

  // Hand Tools
  {
    id: '7',
    name: 'Stanley FatMax Pro Utility Knife',
    description: 'Heavy-duty utility knife with ergonomic design and retractable blade',
    price: 29.99,
    image: 'https://via.placeholder.com/400x300/4a90e2/ffffff?text=Stanley+FatMax+Knife',
    category: 'hand-tools',
    brand: 'Stanley',
    inStock: true,
    featured: true,
    specifications: {
      'Blade Type': 'Retractable',
      'Handle Material': 'Bi-material',
      'Blade Storage': 'Yes',
      'Length': '180mm'
    }
  },
  {
    id: '8',
    name: 'Stanley Combination Pliers Set',
    description: 'Professional grade combination pliers for gripping and cutting applications',
    price: 45.99,
    image: 'https://via.placeholder.com/400x300/4a90e2/ffffff?text=Stanley+Pliers',
    category: 'hand-tools',
    brand: 'Stanley',
    inStock: true,
    featured: false,
    specifications: {
      'Material': 'Chrome Vanadium Steel',
      'Length': '200mm',
      'Insulated': 'No',
      'Type': 'Combination'
    }
  },
  {
    id: '9',
    name: 'Stanley Screwdriver Set Professional',
    description: 'Complete set of precision screwdrivers for various applications',
    price: 39.99,
    image: 'https://via.placeholder.com/400x300/4a90e2/ffffff?text=Stanley+Screwdrivers',
    category: 'hand-tools',
    brand: 'Stanley',
    inStock: true,
    featured: false,
    specifications: {
      'Pieces': '12',
      'Types': 'Phillips & Slotted',
      'Handle': 'Ergonomic',
      'Material': 'Chrome Vanadium'
    }
  },
  {
    id: '10',
    name: 'Stanley Claw Hammer',
    description: 'Professional claw hammer with steel handle for durability and balance',
    price: 34.99,
    image: '/images/products/stanley-hammer.jpg',
    category: 'hand-tools',
    brand: 'Stanley',
    inStock: true,
    featured: false,
    specifications: {
      'Weight': '450g',
      'Handle Material': 'Steel',
      'Head Material': 'Forged Steel',
      'Length': '330mm'
    }
  },

  // Safety Products
  {
    id: '11',
    name: '3M Safety Helmet Hard Hat',
    description: 'Industrial safety helmet with adjustable suspension system for maximum protection',
    price: 45.99,
    image: '/images/products/3m-safety-helmet.jpg',
    category: 'safety-products',
    brand: '3M',
    inStock: true,
    featured: true,
    specifications: {
      'Material': 'HDPE',
      'Suspension': '4-Point',
      'Ventilation': 'Yes',
      'Standard': 'EN 397'
    }
  },
  {
    id: '12',
    name: '3M Safety Gloves Cut Resistant',
    description: 'High-performance cut-resistant gloves for handling sharp materials',
    price: 19.99,
    image: '/images/products/3m-safety-gloves.jpg',
    category: 'safety-products',
    brand: '3M',
    inStock: true,
    featured: false,
    specifications: {
      'Cut Level': 'Level 5',
      'Material': 'HPPE',
      'Coating': 'Nitrile',
      'Size Range': 'S-XL'
    }
  },
  {
    id: '13',
    name: '3M High Visibility Safety Jacket',
    description: 'Reflective safety jacket for enhanced visibility in low-light conditions',
    price: 29.99,
    image: '/images/products/3m-safety-jacket.jpg',
    category: 'safety-products',
    brand: '3M',
    inStock: true,
    featured: false,
    specifications: {
      'Class': 'Class 2',
      'Material': 'Polyester',
      'Reflective Tape': 'Yes',
      'Closure': 'Zipper'
    }
  },
  {
    id: '14',
    name: '3M Safety Shoes Steel Toe',
    description: 'Protective safety shoes with steel toe cap and anti-slip sole',
    price: 89.99,
    image: '/images/products/3m-safety-shoes.jpg',
    category: 'safety-products',
    brand: '3M',
    inStock: true,
    featured: true,
    specifications: {
      'Toe Protection': 'Steel',
      'Sole Type': 'Anti-slip',
      'Material': 'Leather',
      'Standard': 'EN ISO 20345'
    }
  },

  // Plumbing Products
  {
    id: '15',
    name: 'PVC Pipe System 110mm',
    description: 'High-quality PVC pipes for drainage and sewerage applications',
    price: 15.99,
    image: '/images/products/pvc-pipe-110mm.jpg',
    category: 'plumbing-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Diameter': '110mm',
      'Length': '3m',
      'Material': 'PVC',
      'Pressure Rating': '6 bar'
    }
  },
  {
    id: '16',
    name: 'Pipe Fittings Elbow 90°',
    description: 'Durable pipe fittings for connecting pipes at 90-degree angles',
    price: 8.99,
    image: '/images/products/pipe-fittings-elbow.jpg',
    category: 'plumbing-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Angle': '90°',
      'Material': 'PVC',
      'Size Range': '20-110mm',
      'Type': 'Solvent Weld'
    }
  },
  {
    id: '17',
    name: 'Ball Valve Brass 1/2 inch',
    description: 'Brass ball valve for water control in plumbing systems',
    price: 12.99,
    image: '/images/products/ball-valve-brass.jpg',
    category: 'plumbing-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Size': '1/2 inch',
      'Material': 'Brass',
      'Type': 'Full Port',
      'Pressure': '16 bar'
    }
  },

  // Welding Products
  {
    id: '18',
    name: 'MIG Welding Machine 200A',
    description: 'Professional MIG welding machine for metal fabrication and repair work',
    price: 799.99,
    image: '/images/products/mig-welder-200a.jpg',
    category: 'welding-products',
    brand: 'Generic',
    inStock: true,
    featured: true,
    specifications: {
      'Current': '200A',
      'Voltage': '220V',
      'Duty Cycle': '60%',
      'Wire Diameter': '0.6-1.2mm'
    }
  },
  {
    id: '19',
    name: 'Welding Helmet Auto-Darkening',
    description: 'Auto-darkening welding helmet with adjustable shade control',
    price: 149.99,
    image: '/images/products/welding-helmet-auto.jpg',
    category: 'welding-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Shade Range': '9-13',
      'Response Time': '1/25000s',
      'Viewing Area': '100x50mm',
      'Power': 'Solar + Battery'
    }
  },
  {
    id: '20',
    name: 'Welding Torch TIG',
    description: 'Professional TIG welding torch for precision welding applications',
    price: 89.99,
    image: '/images/products/tig-torch.jpg',
    category: 'welding-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Current': '200A',
      'Cooling': 'Air Cooled',
      'Cable Length': '4m',
      'Duty Cycle': '35%'
    }
  },

  // Adhesives and Lubricants
  {
    id: '21',
    name: 'Industrial Adhesive Epoxy 500ml',
    description: 'High-strength epoxy adhesive for bonding metal, concrete, and composites',
    price: 24.99,
    image: '/images/products/epoxy-adhesive.jpg',
    category: 'adhesives-lubricants',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Volume': '500ml',
      'Cure Time': '24 hours',
      'Temperature Range': '-40°C to +120°C',
      'Tensile Strength': '25 MPa'
    }
  },
  {
    id: '22',
    name: 'Multi-Purpose Lubricant Spray',
    description: 'Penetrating lubricant for loosening stuck parts and preventing corrosion',
    price: 9.99,
    image: '/images/products/lubricant-spray.jpg',
    category: 'adhesives-lubricants',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Volume': '400ml',
      'Type': 'Penetrating',
      'Temperature Range': '-20°C to +150°C',
      'Application': 'Spray'
    }
  },

  // Hardware and Sanitary
  {
    id: '23',
    name: 'Bathroom Faucet Chrome Finish',
    description: 'Modern bathroom faucet with chrome finish and ceramic cartridge',
    price: 89.99,
    image: '/images/products/bathroom-faucet-chrome.jpg',
    category: 'hardware-sanitary',
    brand: 'Generic',
    inStock: true,
    featured: true,
    specifications: {
      'Finish': 'Chrome',
      'Cartridge': 'Ceramic',
      'Installation': 'Single Hole',
      'Flow Rate': '2.2 GPM'
    }
  },
  {
    id: '24',
    name: 'Shower System Rain Head',
    description: 'Complete shower system with rain head and hand shower',
    price: 199.99,
    image: '/images/products/shower-system-rain.jpg',
    category: 'hardware-sanitary',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Head Size': '200mm',
      'Finish': 'Brushed Nickel',
      'Pressure': 'High Pressure',
      'Installation': 'Wall Mount'
    }
  },
  {
    id: '25',
    name: 'Kitchen Sink Stainless Steel',
    description: 'Double bowl stainless steel kitchen sink with sound dampening',
    price: 159.99,
    image: '/images/products/kitchen-sink-steel.jpg',
    category: 'hardware-sanitary',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Material': '304 Stainless Steel',
      'Bowls': 'Double',
      'Gauge': '18',
      'Sound Dampening': 'Yes'
    }
  },

  // Paint Supplies
  {
    id: '26',
    name: 'Interior Paint Primer 4L',
    description: 'High-quality primer for interior walls and ceilings',
    price: 34.99,
    image: '/images/products/interior-primer-4l.jpg',
    category: 'paint-supplies',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Volume': '4L',
      'Coverage': '40-50 m²',
      'Finish': 'Matte',
      'Dry Time': '4 hours'
    }
  },
  {
    id: '27',
    name: 'Paint Brush Set Professional',
    description: 'Professional paint brush set for various painting applications',
    price: 29.99,
    image: '/images/products/paint-brush-set.jpg',
    category: 'paint-supplies',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Pieces': '5',
      'Bristle Type': 'Synthetic',
      'Sizes': '1", 2", 3", 4", 6"',
      'Handle': 'Wooden'
    }
  },

  // Electrical Products
  {
    id: '28',
    name: 'Electrical Cable 2.5mm² 100m',
    description: 'PVC insulated electrical cable for domestic and commercial wiring',
    price: 89.99,
    image: '/images/products/electrical-cable-2-5mm.jpg',
    category: 'electrical-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Cross Section': '2.5mm²',
      'Length': '100m',
      'Insulation': 'PVC',
      'Voltage Rating': '450/750V'
    }
  },
  {
    id: '29',
    name: 'Circuit Breaker MCB 20A',
    description: 'Miniature circuit breaker for electrical protection',
    price: 15.99,
    image: '/images/products/mcb-20a.jpg',
    category: 'electrical-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Current Rating': '20A',
      'Poles': 'Single',
      'Breaking Capacity': '6kA',
      'Type': 'B Curve'
    }
  },

  // Waterproofing Products
  {
    id: '30',
    name: 'Waterproof Membrane 20kg',
    description: 'Liquid waterproofing membrane for roofs and foundations',
    price: 79.99,
    image: '/images/products/waterproof-membrane-20kg.jpg',
    category: 'waterproofing-products',
    brand: 'Generic',
    inStock: true,
    featured: false,
    specifications: {
      'Weight': '20kg',
      'Coverage': '20-25 m²',
      'Type': 'Liquid Applied',
      'Application': 'Brush/Roller'
    }
  }
];

export const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Bosch',
    logo: 'https://via.placeholder.com/200x100/ffffff/ff6b35?text=BOSCH',
    description: 'Leading manufacturer of power tools and accessories',
    website: 'https://www.bosch.com',
    featured: true
  },
  {
    id: '2',
    name: 'Stanley',
    logo: 'https://via.placeholder.com/200x100/ffffff/4a90e2?text=STANLEY',
    description: 'Trusted hand tools and storage solutions',
    website: 'https://www.stanley.com',
    featured: true
  },
  {
    id: '3',
    name: 'DeWalt',
    logo: 'https://via.placeholder.com/200x100/ffffff/f5a623?text=DEWALT',
    description: 'Professional power tools and accessories',
    website: 'https://www.dewalt.com',
    featured: true
  },
  {
    id: '4',
    name: 'Makita',
    logo: 'https://via.placeholder.com/200x100/ffffff/7ed321?text=MAKITA',
    description: 'Innovative power tools for professionals',
    website: 'https://www.makita.com',
    featured: true
  },
  {
    id: '5',
    name: '3M',
    logo: 'https://via.placeholder.com/200x100/ffffff/d0021b?text=3M',
    description: 'Safety and industrial products',
    website: 'https://www.3m.com',
    featured: true
  }
];

export const mockHeroSlides: HeroSlide[] = [
  {
    id: '1',
    title: 'PRESENTING BOSCH PROFESSIONAL',
    subtitle: 'Professional grade power tools including the GBH 5-40 DCE SDS-MAX Rotary Hammer with vibration control',
    image: 'https://via.placeholder.com/1200x600/ff6b35/ffffff?text=BOSCH+PROFESSIONAL+TOOLS',
    ctaText: 'View Product',
    ctaLink: '/products/1'
  },
  {
    id: '2',
    title: 'SAFETY FIRST SOLUTIONS',
    subtitle: 'Complete range of personal protective equipment and safety products for construction professionals',
    image: 'https://via.placeholder.com/1200x600/f5a623/ffffff?text=SAFETY+FIRST+SOLUTIONS',
    ctaText: 'Browse Safety Products',
    ctaLink: '/categories/safety-products'
  },
  {
    id: '3',
    title: 'COMPREHENSIVE BUILDING SUPPLIES',
    subtitle: 'From power tools to plumbing, welding to electrical - everything you need for construction projects',
    image: 'https://via.placeholder.com/1200x600/7ed321/ffffff?text=COMPREHENSIVE+BUILDING+SUPPLIES',
    ctaText: 'View All Categories',
    ctaLink: '/categories'
  }
];

export const mockFeatures: Feature[] = [
  {
    id: '1',
    title: 'Premium Quality',
    description: 'Only the best brands and highest quality products',
    icon: 'shield-check'
  },
  {
    id: '2',
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery across UAE',
    icon: 'truck'
  },
  {
    id: '3',
    title: 'Expert Support',
    description: '24/7 technical support and consultation',
    icon: 'phone'
  },
  {
    id: '4',
    title: 'Competitive Pricing',
    description: 'Best prices guaranteed on all products',
    icon: 'tag'
  }
];

export const mockSiteConfig: SiteConfig = {
  siteName: 'Building Material Supplier',
  tagline: 'Your Complete Building Materials Solution',
  logo: '/images/logo.svg',
  contactInfo: {
    phone: '+971 4 2243449',
    email: 'info@buildingmaterialsupplier.me',
    address: 'Dubai, United Arab Emirates',
    workingHours: 'Mon-Sat: 8AM-6PM'
  },
  socialLinks: {
    facebook: 'https://facebook.com/buildingmaterialsupplier',
    twitter: 'https://twitter.com/buildingmaterialsupplier',
    instagram: 'https://instagram.com/buildingmaterialsupplier',
    linkedin: 'https://linkedin.com/company/buildingmaterialsupplier'
  }
};

// API functions with promises to simulate real API calls
export const mockApi = {
  getCategories: (): Promise<Category[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCategories), 300);
    });
  },

  getFeaturedCategories: (): Promise<Category[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCategories.filter(cat => cat.featured)), 300);
    });
  },

  getProducts: (categorySlug?: string): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (categorySlug) {
          resolve(mockProducts.filter(product => product.category === categorySlug));
        }
        resolve(mockProducts);
      }, 300);
    });
  },

  getFeaturedProducts: (): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockProducts.filter(product => product.featured)), 300);
    });
  },

  getProduct: (id: string): Promise<Product | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === id);
        resolve(product || null);
      }, 300);
    });
  },

  getBrands: (): Promise<Brand[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockBrands), 300);
    });
  },

  getFeaturedBrands: (): Promise<Brand[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockBrands.filter(brand => brand.featured)), 300);
    });
  },

  getHeroSlides: (): Promise<HeroSlide[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockHeroSlides), 300);
    });
  },

  getFeatures: (): Promise<Feature[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockFeatures), 300);
    });
  },

  getSiteConfig: (): Promise<SiteConfig> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockSiteConfig), 300);
    });
  }
};
