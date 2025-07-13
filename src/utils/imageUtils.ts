// Utility function to generate placeholder images for products
export const generatePlaceholderImage = (
  category: string, 
  productName: string, 
  width: number = 400, 
  height: number = 300
): string => {
  const categoryColors: Record<string, string> = {
    'power-tools': 'ff6b35/ffffff',
    'hand-tools': '4a90e2/ffffff',
    'safety-products': 'f5a623/ffffff',
    'plumbing-products': '7ed321/ffffff',
    'welding-products': 'd0021b/ffffff',
    'adhesives-lubricants': 'bd10e0/ffffff',
    'hardware-sanitary': '50e3c2/ffffff',
    'paint-supplies': 'b8e986/ffffff',
    'electrical-products': 'f8e71c/ffffff',
    'waterproofing-products': '9013fe/ffffff',
    'default': 'e5e5e5/9ca3af'
  };

  const colorScheme = categoryColors[category] || categoryColors['default'];
  const encodedName = encodeURIComponent(productName.substring(0, 20));
  
  return `https://via.placeholder.com/${width}x${height}/${colorScheme}?text=${encodedName}`;
};

// Generate gallery images for a product
export const generateProductGallery = (
  category: string, 
  productName: string, 
  imageCount: number = 3
): string[] => {
  const gallery: string[] = [];
  
  for (let i = 0; i < imageCount; i++) {
    const suffix = i === 0 ? '' : `+${i + 1}`;
    gallery.push(generatePlaceholderImage(category, productName + suffix, 400, 400));
  }
  
  return gallery;
};
