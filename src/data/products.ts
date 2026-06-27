import type { Product, Category, Collection, Brand } from '@/types';

const IMG = {
  hero1: 'https://images.pexels.com/photos/9558913/pexels-photo-9558913.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  hero2: 'https://images.pexels.com/photos/20235870/pexels-photo-20235870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  hero3: 'https://images.pexels.com/photos/7760554/pexels-photo-7760554.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  p1: 'https://images.pexels.com/photos/5119187/pexels-photo-5119187.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p2: 'https://images.pexels.com/photos/8483758/pexels-photo-8483758.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p3: 'https://images.pexels.com/photos/36441562/pexels-photo-36441562.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p4: 'https://images.pexels.com/photos/6995859/pexels-photo-6995859.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p5: 'https://images.pexels.com/photos/34815169/pexels-photo-34815169.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p6: 'https://images.pexels.com/photos/9558902/pexels-photo-9558902.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p7: 'https://images.pexels.com/photos/9558593/pexels-photo-9558593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p8: 'https://images.pexels.com/photos/9558716/pexels-photo-9558716.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p9: 'https://images.pexels.com/photos/33772480/pexels-photo-33772480.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p10: 'https://images.pexels.com/photos/4464816/pexels-photo-4464816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p11: 'https://images.pexels.com/photos/36624450/pexels-photo-36624450.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  p12: 'https://images.pexels.com/photos/7815364/pexels-photo-7815364.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  col1: 'https://images.pexels.com/photos/9594432/pexels-photo-9594432.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  col2: 'https://images.pexels.com/photos/9595284/pexels-photo-9595284.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  col3: 'https://images.pexels.com/photos/9788954/pexels-photo-9788954.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  col4: 'https://images.pexels.com/photos/30263576/pexels-photo-30263576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
};

export const categories: Category[] = [
  { id: 'cat-1', name: 'Tops', slug: 'tops', description: 'T-shirts, shirts, blouses & more', image: IMG.p6, productCount: 45, position: 1 },
  { id: 'cat-2', name: 'Bottoms', slug: 'bottoms', description: 'Jeans, trousers, skirts & shorts', image: IMG.p7, productCount: 38, position: 2 },
  { id: 'cat-3', name: 'Outerwear', slug: 'outerwear', description: 'Jackets, coats & blazers', image: IMG.p1, productCount: 24, position: 3 },
  { id: 'cat-4', name: 'Dresses', slug: 'dresses', description: 'Casual, formal & evening dresses', image: IMG.p2, productCount: 31, position: 4 },
  { id: 'cat-5', name: 'Accessories', slug: 'accessories', description: 'Bags, scarves, hats & jewelry', image: IMG.col4, productCount: 52, position: 5 },
  { id: 'cat-6', name: 'Activewear', slug: 'activewear', description: 'Sport & athleisure wear', image: IMG.p4, productCount: 19, position: 6 },
];

export const collections: Collection[] = [
  { id: 'col-1', name: 'Spring/Summer 2025', slug: 'spring-summer-2025', description: 'Fresh styles for the warmer days', image: IMG.col3, productCount: 28, featured: true, season: 'SS25' },
  { id: 'col-2', name: 'Autumn Essentials', slug: 'autumn-essentials', description: 'Layering pieces for the season', image: IMG.p9, productCount: 22, featured: true, season: 'AW24' },
  { id: 'col-3', name: 'Minimal Edit', slug: 'minimal-edit', description: 'Clean lines, timeless appeal', image: IMG.p11, productCount: 16, featured: true },
  { id: 'col-4', name: 'Weekend Wardrobe', slug: 'weekend-wardrobe', description: 'Effortless casual looks', image: IMG.col1, productCount: 20, featured: false },
];

export const brands: Brand[] = [
  { id: 'brand-1', name: 'ATELIER Studio', slug: 'atelier-studio', description: 'Our in-house premium label' },
  { id: 'brand-2', name: 'Norde', slug: 'norde', description: 'Scandinavian minimalism' },
  { id: 'brand-3', name: 'Maison Libre', slug: 'maison-libre', description: 'Contemporary French fashion' },
  { id: 'brand-4', name: 'Urban Core', slug: 'urban-core', description: 'Street-inspired essentials' },
];

const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const makeVariants = (productId: string, basePrice: number, salePrice: number | undefined, colors: Array<{ name: string; hex: string }>) =>
  colors.flatMap((color) =>
    sizes.map((size, si) => ({
      id: `${productId}-${color.name.toLowerCase()}-${size.toLowerCase()}`,
      productId,
      color: color.name,
      colorHex: color.hex,
      size,
      sku: `${productId}-${color.name.substring(0, 2).toUpperCase()}-${size}`,
      price: basePrice,
      salePrice,
      stock: Math.floor(Math.random() * 30) + 2 + si,
      images: [],
      isDefault: color.name === colors[0].name && size === 'M',
    }))
  );

const sizeChart = {
  headers: ['Size', 'Chest (in)', 'Waist (in)', 'Length (in)'],
  rows: [
    { size: 'XS', measurements: ['34', '28', '26'] },
    { size: 'S', measurements: ['36', '30', '27'] },
    { size: 'M', measurements: ['38', '32', '28'] },
    { size: 'L', measurements: ['40', '34', '29'] },
    { size: 'XL', measurements: ['42', '36', '30'] },
  ],
};

export const products: Product[] = [
  {
    id: 'prod-1', name: 'Essential Cotton Tee', slug: 'essential-cotton-tee',
    description: 'A wardrobe staple crafted from 100% organic cotton. Features a relaxed fit with a classic crew neck. Pre-washed for an ultra-soft feel that gets better with every wear. Sustainably sourced and ethically manufactured.',
    shortDescription: 'Organic cotton crew neck tee with a relaxed fit.',
    brand: 'ATELIER Studio', sku: 'AT-ECT-001', categoryId: 'cat-1', categoryName: 'Tops',
    collectionIds: ['col-1', 'col-4'], gender: 'unisex', material: '100% Organic Cotton',
    season: 'All Season', tags: ['basics', 'cotton', 'sustainable'], basePrice: 45, salePrice: undefined,
    images: [
      { id: 'img-1', url: IMG.p6, alt: 'Essential Cotton Tee - Front', position: 0, isDefault: true },
      { id: 'img-2', url: IMG.p7, alt: 'Essential Cotton Tee - Side', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-1', 45, undefined, [{ name: 'Black', hex: '#1a1a1a' }, { name: 'White', hex: '#ffffff' }, { name: 'Navy', hex: '#1e3a5f' }]),
    sizeChart, status: 'active', featured: true, newArrival: false, bestSeller: true,
    rating: 4.8, reviewCount: 124, createdAt: '2024-09-15', updatedAt: '2025-01-10',
  },
  {
    id: 'prod-2', name: 'Tailored Wool Blazer', slug: 'tailored-wool-blazer',
    description: 'Impeccably tailored blazer in premium Italian wool blend. Features a structured shoulder, single-button closure, and functional pockets. A versatile piece that transitions seamlessly from office to evening.',
    shortDescription: 'Italian wool blend blazer with structured shoulders.',
    brand: 'Maison Libre', sku: 'ML-TWB-002', categoryId: 'cat-3', categoryName: 'Outerwear',
    collectionIds: ['col-2', 'col-3'], gender: 'women', material: '80% Wool, 20% Polyester',
    season: 'Autumn/Winter', tags: ['blazer', 'formal', 'wool'], basePrice: 289, salePrice: 229,
    images: [
      { id: 'img-3', url: IMG.p2, alt: 'Tailored Wool Blazer - White', position: 0, isDefault: true },
      { id: 'img-4', url: IMG.p5, alt: 'Tailored Wool Blazer - Black', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-2', 289, 229, [{ name: 'Ivory', hex: '#f5f0e8' }, { name: 'Charcoal', hex: '#36454f' }]),
    sizeChart, status: 'active', featured: true, newArrival: true, bestSeller: false,
    rating: 4.9, reviewCount: 67, createdAt: '2024-11-01', updatedAt: '2025-01-12',
  },
  {
    id: 'prod-3', name: 'Oversized Trench Coat', slug: 'oversized-trench-coat',
    description: 'A modern reimagining of the classic trench. Cut in an oversized silhouette with water-resistant cotton canvas. Features storm flap, adjustable belt, and deep pockets. The perfect transitional piece.',
    shortDescription: 'Water-resistant cotton canvas trench coat.',
    brand: 'Maison Libre', sku: 'ML-OTC-003', categoryId: 'cat-3', categoryName: 'Outerwear',
    collectionIds: ['col-2'], gender: 'women', material: 'Cotton Canvas with DWR finish',
    season: 'Autumn/Winter', tags: ['trench', 'coat', 'outerwear', 'water-resistant'], basePrice: 395, salePrice: undefined,
    images: [
      { id: 'img-5', url: IMG.p1, alt: 'Oversized Trench Coat', position: 0, isDefault: true },
      { id: 'img-6', url: IMG.p11, alt: 'Trench Coat - Back', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-3', 395, undefined, [{ name: 'Camel', hex: '#c19a6b' }, { name: 'Black', hex: '#1a1a1a' }]),
    sizeChart, status: 'active', featured: true, newArrival: true, bestSeller: false,
    rating: 4.7, reviewCount: 43, createdAt: '2024-10-20', updatedAt: '2025-01-08',
  },
  {
    id: 'prod-4', name: 'Minimal Hoodie', slug: 'minimal-hoodie',
    description: 'Elevated everyday hoodie in heavyweight French terry. Features a minimalist design with a kangaroo pocket and adjustable drawstring hood. Brushed interior for exceptional warmth and comfort.',
    shortDescription: 'Heavyweight French terry hoodie with minimal design.',
    brand: 'Urban Core', sku: 'UC-MH-004', categoryId: 'cat-1', categoryName: 'Tops',
    collectionIds: ['col-4'], gender: 'unisex', material: '100% Cotton French Terry (400 GSM)',
    season: 'All Season', tags: ['hoodie', 'casual', 'heavyweight'], basePrice: 95, salePrice: 79,
    images: [
      { id: 'img-7', url: IMG.p4, alt: 'Minimal Hoodie - Grey', position: 0, isDefault: true },
      { id: 'img-8', url: IMG.p6, alt: 'Minimal Hoodie - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-4', 95, 79, [{ name: 'Heather Grey', hex: '#b2beb5' }, { name: 'Black', hex: '#1a1a1a' }, { name: 'Oat', hex: '#ddd5c8' }]),
    sizeChart, status: 'active', featured: false, newArrival: false, bestSeller: true,
    rating: 4.6, reviewCount: 89, createdAt: '2024-08-10', updatedAt: '2025-01-05',
  },
  {
    id: 'prod-5', name: 'Silk Midi Dress', slug: 'silk-midi-dress',
    description: 'Luxurious slip dress in pure mulberry silk with a fluid drape. Features adjustable spaghetti straps, bias cut, and a subtle V-neckline. Effortless elegance for any occasion from brunch to evening events.',
    shortDescription: 'Pure mulberry silk slip dress with bias cut.',
    brand: 'Maison Libre', sku: 'ML-SMD-005', categoryId: 'cat-4', categoryName: 'Dresses',
    collectionIds: ['col-1', 'col-3'], gender: 'women', material: '100% Mulberry Silk',
    season: 'Spring/Summer', tags: ['silk', 'dress', 'midi', 'evening'], basePrice: 245, salePrice: undefined,
    images: [
      { id: 'img-9', url: IMG.p12, alt: 'Silk Midi Dress', position: 0, isDefault: true },
      { id: 'img-10', url: IMG.p5, alt: 'Silk Midi Dress - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-5', 245, undefined, [{ name: 'Champagne', hex: '#f7e7ce' }, { name: 'Black', hex: '#1a1a1a' }, { name: 'Burgundy', hex: '#800020' }]),
    sizeChart, status: 'active', featured: true, newArrival: true, bestSeller: false,
    rating: 4.9, reviewCount: 56, createdAt: '2024-12-01', updatedAt: '2025-01-15',
  },
  {
    id: 'prod-6', name: 'Relaxed Linen Shirt', slug: 'relaxed-linen-shirt',
    description: 'Breezy linen shirt perfect for warm-weather styling. Features a relaxed fit, camp collar, and mother-of-pearl buttons. Garment-dyed for a perfectly lived-in look from day one.',
    shortDescription: 'Camp collar linen shirt with relaxed fit.',
    brand: 'Norde', sku: 'ND-RLS-006', categoryId: 'cat-1', categoryName: 'Tops',
    collectionIds: ['col-1'], gender: 'men', material: '100% European Linen',
    season: 'Spring/Summer', tags: ['linen', 'shirt', 'camp-collar', 'summer'], basePrice: 110, salePrice: 89,
    images: [
      { id: 'img-11', url: IMG.p8, alt: 'Relaxed Linen Shirt', position: 0, isDefault: true },
      { id: 'img-12', url: IMG.p7, alt: 'Linen Shirt - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-6', 110, 89, [{ name: 'White', hex: '#ffffff' }, { name: 'Sky Blue', hex: '#87ceeb' }, { name: 'Sand', hex: '#c2b280' }]),
    sizeChart, status: 'active', featured: false, newArrival: true, bestSeller: false,
    rating: 4.5, reviewCount: 34, createdAt: '2024-12-15', updatedAt: '2025-01-10',
  },
  {
    id: 'prod-7', name: 'High-Rise Straight Jeans', slug: 'high-rise-straight-jeans',
    description: 'Classic five-pocket jeans in premium Japanese selvedge denim. Features a high rise and straight leg for a timeless silhouette. Raw unwashed finish that develops beautiful fades over time.',
    shortDescription: 'Japanese selvedge denim straight-leg jeans.',
    brand: 'Urban Core', sku: 'UC-HSJ-007', categoryId: 'cat-2', categoryName: 'Bottoms',
    collectionIds: ['col-3', 'col-4'], gender: 'unisex', material: '14oz Japanese Selvedge Denim',
    season: 'All Season', tags: ['jeans', 'denim', 'selvedge', 'straight'], basePrice: 165, salePrice: undefined,
    images: [
      { id: 'img-13', url: IMG.p7, alt: 'High-Rise Straight Jeans', position: 0, isDefault: true },
      { id: 'img-14', url: IMG.p8, alt: 'Jeans - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-7', 165, undefined, [{ name: 'Raw Indigo', hex: '#2e3b55' }, { name: 'Washed Black', hex: '#3b3b3b' }]),
    sizeChart, status: 'active', featured: false, newArrival: false, bestSeller: true,
    rating: 4.7, reviewCount: 98, createdAt: '2024-07-20', updatedAt: '2025-01-08',
  },
  {
    id: 'prod-8', name: 'Cashmere Crew Sweater', slug: 'cashmere-crew-sweater',
    description: 'Ultra-fine Mongolian cashmere knit in a classic crew neck silhouette. Lightweight yet incredibly warm. Features ribbed cuffs and hem for a polished finish. Investment knitwear that lasts seasons.',
    shortDescription: 'Mongolian cashmere crew neck sweater.',
    brand: 'Norde', sku: 'ND-CCS-008', categoryId: 'cat-1', categoryName: 'Tops',
    collectionIds: ['col-2', 'col-3'], gender: 'unisex', material: '100% Grade-A Mongolian Cashmere',
    season: 'Autumn/Winter', tags: ['cashmere', 'sweater', 'knitwear', 'luxury'], basePrice: 225, salePrice: 189,
    images: [
      { id: 'img-15', url: IMG.p9, alt: 'Cashmere Crew Sweater', position: 0, isDefault: true },
      { id: 'img-16', url: IMG.p6, alt: 'Cashmere Sweater - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-8', 225, 189, [{ name: 'Camel', hex: '#c19a6b' }, { name: 'Charcoal', hex: '#36454f' }, { name: 'Cream', hex: '#fffdd0' }]),
    sizeChart, status: 'active', featured: true, newArrival: false, bestSeller: true,
    rating: 4.8, reviewCount: 76, createdAt: '2024-09-01', updatedAt: '2025-01-12',
  },
  {
    id: 'prod-9', name: 'Structured Leather Tote', slug: 'structured-leather-tote',
    description: 'Hand-finished Italian leather tote with a structured silhouette. Features internal zip pocket, magnetic closure, and reinforced handles. Develops a rich patina with use. Unlined for a clean, modern feel.',
    shortDescription: 'Italian leather tote with structured silhouette.',
    brand: 'ATELIER Studio', sku: 'AT-SLT-009', categoryId: 'cat-5', categoryName: 'Accessories',
    collectionIds: ['col-3'], gender: 'women', material: 'Full-grain Italian Leather',
    season: 'All Season', tags: ['bag', 'leather', 'tote', 'accessory'], basePrice: 320, salePrice: undefined,
    images: [
      { id: 'img-17', url: IMG.col2, alt: 'Structured Leather Tote', position: 0, isDefault: true },
      { id: 'img-18', url: IMG.col4, alt: 'Leather Tote - Detail', position: 1, isDefault: false },
    ],
    variants: [
      { id: 'prod-9-black-os', productId: 'prod-9', color: 'Black', colorHex: '#1a1a1a', size: 'One Size', sku: 'AT-SLT-BK-OS', price: 320, stock: 12, images: [], isDefault: true },
      { id: 'prod-9-tan-os', productId: 'prod-9', color: 'Tan', colorHex: '#d2b48c', size: 'One Size', sku: 'AT-SLT-TN-OS', price: 320, stock: 8, images: [], isDefault: false },
    ],
    sizeChart: undefined, status: 'active', featured: true, newArrival: false, bestSeller: false,
    rating: 4.6, reviewCount: 29, createdAt: '2024-10-05', updatedAt: '2025-01-06',
  },
  {
    id: 'prod-10', name: 'Performance Track Pants', slug: 'performance-track-pants',
    description: 'Technical track pants with a tapered fit in four-way stretch fabric. Features zip pockets, elasticated waist with internal drawcord, and zip ankle cuffs. Moisture-wicking and breathable for active lifestyles.',
    shortDescription: 'Four-way stretch tapered track pants.',
    brand: 'Urban Core', sku: 'UC-PTP-010', categoryId: 'cat-6', categoryName: 'Activewear',
    collectionIds: ['col-4'], gender: 'unisex', material: '88% Polyester, 12% Elastane',
    season: 'All Season', tags: ['track-pants', 'activewear', 'sport', 'performance'], basePrice: 85, salePrice: undefined,
    images: [
      { id: 'img-19', url: IMG.p7, alt: 'Performance Track Pants', position: 0, isDefault: true },
      { id: 'img-20', url: IMG.p4, alt: 'Track Pants - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-10', 85, undefined, [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Slate', hex: '#708090' }]),
    sizeChart, status: 'active', featured: false, newArrival: true, bestSeller: false,
    rating: 4.4, reviewCount: 41, createdAt: '2024-12-20', updatedAt: '2025-01-14',
  },
  {
    id: 'prod-11', name: 'Pleated Wide-Leg Trousers', slug: 'pleated-wide-leg-trousers',
    description: 'Elevated wide-leg trousers with a double pleat front. Crafted from lightweight tropical wool for year-round comfort. Features a high waist, side pockets, and a clean back. Drapes beautifully.',
    shortDescription: 'Tropical wool wide-leg pleated trousers.',
    brand: 'Maison Libre', sku: 'ML-PWT-011', categoryId: 'cat-2', categoryName: 'Bottoms',
    collectionIds: ['col-1', 'col-3'], gender: 'women', material: '100% Tropical Wool',
    season: 'All Season', tags: ['trousers', 'wide-leg', 'wool', 'tailored'], basePrice: 195, salePrice: 159,
    images: [
      { id: 'img-21', url: IMG.p2, alt: 'Pleated Wide-Leg Trousers', position: 0, isDefault: true },
      { id: 'img-22', url: IMG.p5, alt: 'Wide-Leg Trousers - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-11', 195, 159, [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Ecru', hex: '#c2b280' }]),
    sizeChart, status: 'active', featured: false, newArrival: true, bestSeller: false,
    rating: 4.7, reviewCount: 38, createdAt: '2024-11-15', updatedAt: '2025-01-10',
  },
  {
    id: 'prod-12', name: 'Quilted Vest', slug: 'quilted-vest',
    description: 'Lightweight quilted vest with premium goose down fill. Features a stand collar, two-way zip, and welt pockets. Perfect layering piece for transitional weather. Packable design folds into its own pocket.',
    shortDescription: 'Goose down quilted vest with packable design.',
    brand: 'Norde', sku: 'ND-QV-012', categoryId: 'cat-3', categoryName: 'Outerwear',
    collectionIds: ['col-2'], gender: 'men', material: 'Nylon shell, 90% Goose Down fill',
    season: 'Autumn/Winter', tags: ['vest', 'quilted', 'down', 'layering'], basePrice: 175, salePrice: undefined,
    images: [
      { id: 'img-23', url: IMG.p9, alt: 'Quilted Vest', position: 0, isDefault: true },
      { id: 'img-24', url: IMG.p1, alt: 'Quilted Vest - Detail', position: 1, isDefault: false },
    ],
    variants: makeVariants('prod-12', 175, undefined, [{ name: 'Navy', hex: '#1e3a5f' }, { name: 'Olive', hex: '#556b2f' }, { name: 'Black', hex: '#1a1a1a' }]),
    sizeChart, status: 'active', featured: false, newArrival: false, bestSeller: false,
    rating: 4.5, reviewCount: 22, createdAt: '2024-10-01', updatedAt: '2025-01-03',
  },
];

export const heroSlides = [
  { id: 1, image: IMG.hero1, title: 'New Season,\nNew Essentials', subtitle: 'Explore our Spring/Summer 2025 collection', cta: 'Shop Now', link: '/collections/spring-summer-2025' },
  { id: 2, image: IMG.hero2, title: 'The Art of\nMinimalism', subtitle: 'Timeless pieces for the modern wardrobe', cta: 'Discover', link: '/collections/minimal-edit' },
  { id: 3, image: IMG.hero3, title: 'Weekend\nWardrobe', subtitle: 'Effortless style for every moment', cta: 'Explore', link: '/collections/weekend-wardrobe' },
];
