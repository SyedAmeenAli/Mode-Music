import { Product, Drop } from '../types/commerce';

export const mockProducts: Product[] = [
  {
    id: 'prod-001',
    slug: 'signal-tee-black',
    title: 'SIGNAL TEE',
    subtitle: 'BLACK / HEAVYWEIGHT',
    description: 'Raw transmission timestamps printed on 240GSM heavyweight cotton. Designed for late nights and poor signal.',
    dropId: 'drop-001',
    category: 'tee',
    price: 2500,
    currency: 'INR',
    status: 'available',
    memberDiscountEligible: true,
    featured: true,
    media: [
      { id: 'm1', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop', type: 'front', alt: 'Black tee front' },
      { id: 'm2', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop', type: 'detail', alt: 'Black tee detail' }
    ],
    variants: [
      { id: 'v1', name: 'S', sku: 'SIG-TEE-BLK-S', stockStatus: 'in-stock' },
      { id: 'v2', name: 'M', sku: 'SIG-TEE-BLK-M', stockStatus: 'in-stock' },
      { id: 'v3', name: 'L', sku: 'SIG-TEE-BLK-L', stockStatus: 'low-stock' },
      { id: 'v4', name: 'XL', sku: 'SIG-TEE-BLK-XL', stockStatus: 'out-of-stock' }
    ],
    metadata: {
      fit: 'Oversized Boxy Fit',
      material: '100% Combed Cotton, 240GSM',
      print: 'High-density screen print'
    }
  },
  {
    id: 'prod-002',
    slug: 'frequency-poster-01',
    title: 'FREQUENCY POSTER',
    subtitle: 'A2 / MATTE ARCHIVAL',
    description: 'Distorted CRT signals from Mumbai transmission BOM-004. Printed on museum-grade matte paper.',
    dropId: 'drop-001',
    category: 'poster',
    price: 1200,
    currency: 'INR',
    status: 'available',
    memberDiscountEligible: true,
    featured: true,
    media: [
      { id: 'm3', url: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1000&auto=format&fit=crop', type: 'front', alt: 'Poster mockup' }
    ],
    variants: [
      { id: 'v5', name: 'A2 (420 x 594 mm)', sku: 'FREQ-PST-A2', stockStatus: 'in-stock' }
    ],
    metadata: {
      dimensions: '420 x 594 mm',
      material: '200GSM Archival Matte Paper',
      cityId: 'city-bom'
    }
  },
  {
    id: 'prod-003',
    slug: 'no-requests-slipmat',
    title: 'NO REQUESTS SLIPMAT',
    subtitle: '12" / FELT',
    description: 'Standard 12" felt slipmat. For the selectors.',
    dropId: 'drop-001',
    category: 'slipmat',
    price: 800,
    currency: 'INR',
    status: 'coming-soon',
    memberDiscountEligible: true,
    media: [
      { id: 'm4', url: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=1000&auto=format&fit=crop', type: 'front', alt: 'Slipmat mockup' }
    ],
    variants: [
      { id: 'v6', name: '12 INCH', sku: 'SLIP-NO-REQ', stockStatus: 'out-of-stock' }
    ],
    metadata: {
      material: '16oz Glazed Felt'
    }
  }
];

export const mockDrops: Drop[] = [
  {
    id: 'drop-001',
    slug: 'drop-001',
    title: 'DROP 001',
    index: 1,
    status: 'live',
    description: 'OBJECTS FROM THE SIGNAL. MADE TO LEAVE THE SCREEN.',
    productIds: ['prod-001', 'prod-002', 'prod-003']
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return mockProducts.find(p => p.id === id);
}

export function getDropBySlug(slug: string): Drop | undefined {
  return mockDrops.find(d => d.slug === slug);
}

export function getProductsByDrop(dropId: string): Product[] {
  return mockProducts.filter(p => p.dropId === dropId);
}

export function getAllProducts(): Product[] {
  return mockProducts;
}
