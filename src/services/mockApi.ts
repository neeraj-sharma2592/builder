import type { Product, Category, Brand, HeroSlide, Feature, SiteConfig } from '../types';

// Mock data
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Power Tools',
    slug: 'power-tools',
    description: 'Professional power tools including rotary hammers, grinders, drills, and cutting equipment for construction and industrial applications',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=200&fit=crop&crop=center',
    productCount: 6,
    featured: false
  },
  {
    id: '2',
    name: 'Hand Tools',
    slug: 'hand-tools',
    description: 'High-quality hand tools including pliers, screwdrivers, hammers, and utility knives for precision work and general applications',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop&crop=center',
    productCount: 4,
    featured: false
  },
  {
    id: '3',
    name: 'Safety Products',
    slug: 'safety-products',
    description: 'Complete range of personal protective equipment including helmets, gloves, safety shoes, and high-visibility clothing',
    image: 'https://plus.unsplash.com/premium_photo-1663091850265-30d2751576a7?w=400&h=200&fit=crop&crop=center',
    productCount: 4,
    featured: false
  },
  {
    id: '4',
    name: 'Plumbing Products',
    slug: 'plumbing-products',
    description: 'Comprehensive plumbing solutions including pipes, fittings, valves, and drainage systems for residential and commercial use',
    image: 'https://plus.unsplash.com/premium_photo-1683141384121-3ee034c93a8f?w=400&h=200&fit=crop&crop=center',
    productCount: 3,
    featured: false
  },
  {
    id: '5',
    name: 'Welding Products',
    slug: 'welding-products',
    description: 'Professional welding equipment including MIG welders, TIG torches, welding helmets, and accessories for metal fabrication',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop&crop=center',
    productCount: 3,
    featured: false
  },
  {
    id: '6',
    name: 'Adhesives And Lubricants',
    slug: 'adhesives-lubricants',
    description: 'Industrial adhesives, sealants, and lubricants for bonding, sealing, and maintenance applications',
    image: 'https://images.unsplash.com/photo-1731694405783-299666a28e34?w=400&h=200&fit=crop&crop=center',
    productCount: 2,
    featured: false
  },
  {
    id: '7',
    name: 'Hardware And Sanitary',
    slug: 'hardware-sanitary',
    description: 'Bathroom and kitchen fixtures including faucets, shower systems, sinks, and sanitary hardware',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=200&fit=crop&crop=center',
    productCount: 3,
    featured: false
  },
  {
    id: '8',
    name: 'Paint Supplies',
    slug: 'paint-supplies',
    description: 'Complete painting solutions including primers, paints, brushes, rollers, and surface preparation products',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=200&fit=crop&crop=center',
    productCount: 2,
    featured: false
  },
  {
    id: '9',
    name: 'Electrical Products',
    slug: 'electrical-products',
    description: 'Electrical supplies including cables, circuit breakers, switches, and wiring accessories for electrical installations',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=200&fit=crop&crop=center',
    productCount: 2,
    featured: false
  },
  {
    id: '10',
    name: 'Waterproofing Products',
    slug: 'waterproofing-products',
    description: 'Professional waterproofing solutions including membranes, sealants, and coatings for building protection',
    image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=200&fit=crop&crop=center',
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
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
    inStock: true,
    featured: false,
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
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=400&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=400&fit=crop&crop=center'
    ]
  },
  {
    id: '2',
    name: 'Bosch GAS 12-25 PL Professional Wet Dry Vacuum',
    description: 'Professional wet and dry vacuum cleaner with powerful suction for construction and workshop use',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'power-tools',
    brand: 'BOSCH',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'hand-tools',
    brand: 'STANLEY',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'hand-tools',
    brand: 'STANLEY',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'hand-tools',
    brand: 'STANLEY',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'hand-tools',
    brand: 'STANLEY',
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
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop&crop=center',
    category: 'safety-products',
    brand: 'SIKA',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop&crop=center',
    category: 'safety-products',
    brand: 'SIKA',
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
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop&crop=center',
    category: 'safety-products',
    brand: 'SIKA',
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
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop&crop=center',
    category: 'safety-products',
    brand: 'SIKA',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'plumbing-products',
    brand: 'TUF-FIX',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'plumbing-products',
    brand: 'TUF-FIX',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'plumbing-products',
    brand: 'TUF-FIX',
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
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&crop=center',
    category: 'welding-products',
    brand: 'STUD',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&crop=center',
    category: 'welding-products',
    brand: 'STUD',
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
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&crop=center',
    category: 'welding-products',
    brand: 'STUD',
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
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop&crop=center',
    category: 'adhesives-lubricants',
    brand: 'SIKA',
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
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop&crop=center',
    category: 'adhesives-lubricants',
    brand: 'SIKA',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'hardware-sanitary',
    brand: 'RIDGID HAND TOOLS',
    inStock: true,
    featured: false,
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'hardware-sanitary',
    brand: 'RIDGID HAND TOOLS',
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
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
    category: 'hardware-sanitary',
    brand: 'RIDGID HAND TOOLS',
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
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop&crop=center',
    category: 'paint-supplies',
    brand: 'SIKA',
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
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop&crop=center',
    category: 'paint-supplies',
    brand: 'PREDATOR',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'electrical-products',
    brand: 'SPIT',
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
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop&crop=center',
    category: 'electrical-products',
    brand: 'SPIT',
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
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop&crop=center',
    category: 'waterproofing-products',
    brand: 'SIKA',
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
    name: 'BOSCH',
    logo: '/images/brands/Bosch-Logo.webp',
    description: 'Leading manufacturer of power tools and accessories',
    website: 'https://www.bosch.com',
    featured: false
  },
  {
    id: '2',
    name: 'STANLEY',
    logo: '/images/brands/stanley-logo.webp',
    description: 'Trusted hand tools and storage solutions',
    website: 'https://www.stanley.com',
    featured: false
  },
  {
    id: '3',
    name: 'TUF-FIX',
    logo: '/images/brands/tuf.webp',
    description: 'Professional fastening and anchoring solutions',
    website: 'https://www.tuf-fix.com',
    featured: false
  },
  {
    id: '4',
    name: 'SIKA',
    logo: '/images/brands/sika.webp',
    description: 'Construction chemicals and waterproofing solutions',
    website: 'https://www.sika.com',
    featured: false
  },
  {
    id: '5',
    name: 'RIDGID HAND TOOLS',
    logo: '/images/brands/ridgid.webp',
    description: 'Professional grade hand tools and equipment',
    website: 'https://www.ridgid.com',
    featured: false
  },
  {
    id: '6',
    name: 'PREDATOR',
    logo: '/images/brands/PREDATOR.jpg',
    description: 'High-performance power tools and generators',
    website: 'https://www.predatortools.com',
    featured: false
  },
  {
    id: '7',
    name: 'ROYAL FANS',
    logo: '/images/brands/Royal-2.webp',
    description: 'Premium ventilation and cooling solutions',
    website: 'https://www.royalfans.com',
    featured: false
  },
  {
    id: '8',
    name: 'EZLIFT',
    logo: '/images/brands/ezlift-img.jpg',
    description: 'Material handling and lifting equipment',
    website: 'https://www.ezlift.com',
    featured: false
  },
  {
    id: '9',
    name: 'SPIT',
    logo: '/images/brands/spit-logo.png',
    description: 'Fastening technology and construction tools',
    website: 'https://www.spit.com',
    featured: false
  },
  {
    id: '10',
    name: 'STUD',
    logo: '/images/brands/stud.png',
    description: 'Welding equipment and metal fabrication tools',
    website: 'https://www.stud.com',
    featured: false
  }
];

export const mockHeroSlides: HeroSlide[] = [
  {
    id: '1',
    title: 'Bosch Professional Solutions',
    subtitle: 'Professional grade power tools including the GBH 5-40 DCE SDS-MAX Rotary Hammer with vibration control',
    image: '/images/slider/bosch.webp',
    ctaText: 'View Product',
    ctaLink: '/products/1'
  },
  {
    id: '2',
    title: 'Power and Strength',
    subtitle: 'Trusted Stanley hand tools and storage solutions for professional construction and industrial applications',
    image: '/images/slider/stanley.jpg',
    ctaText: 'Browse Hand Tools',
    ctaLink: '/categories/hand-tools'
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
  siteName: 'RaVenisa',
  tagline: 'BUILT TO LAST, DELIVERED FAST!',
  logo: '/images/logo.png',
  contactInfo: {
    phone: '+971 585380684',
    email: 'sales@ravenisa.co',
    address: 'Dubai, United Arab Emirates',
    workingHours: 'Mon-Sat: 8AM-6PM'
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
