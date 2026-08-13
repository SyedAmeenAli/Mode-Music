import type { Artist } from '../types/broadcast';

export const mockArtists: Artist[] = [
  {
    id: 'artist-001',
    slug: 'selector-001',
    name: 'SELECTOR 001',
    cityId: 'mumbai',
    genreIds: ['techno', 'house'],
    bio: 'ARTIST BIO PENDING.',
    portrait: 'https://images.unsplash.com/photo-1542125571-3315fb3376f9?q=80&w=1968&auto=format&fit=crop',
    type: 'resident',
    featured: true,
    instagram: 'https://instagram.com'
  },
  {
    id: 'artist-002',
    slug: 'selector-002',
    name: 'SELECTOR 002',
    cityId: 'delhi',
    genreIds: ['breaks', 'ukg'],
    bio: 'ARTIST BIO PENDING.',
    portrait: 'https://images.unsplash.com/photo-1570533519896-17b5dfb6070a?q=80&w=1964&auto=format&fit=crop',
    type: 'guest',
    soundcloud: 'https://soundcloud.com'
  },
  {
    id: 'artist-003',
    slug: 'selector-003',
    name: 'SELECTOR 003',
    cityId: 'bengaluru',
    genreIds: ['bass', 'dnb'],
    bio: 'ARTIST BIO PENDING.',
    portrait: 'https://images.unsplash.com/photo-1518173549641-5df7e4d8fb8d?q=80&w=2072&auto=format&fit=crop',
    type: 'guest'
  },
  {
    id: 'artist-004',
    slug: 'selector-004',
    name: 'SELECTOR 004',
    cityId: 'goa',
    genreIds: ['psytrance', 'ambient'],
    bio: 'ARTIST BIO PENDING.',
    portrait: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=1964&auto=format&fit=crop',
    type: 'resident'
  },
  {
    id: 'artist-005',
    slug: 'selector-005',
    name: 'SELECTOR 005',
    cityId: 'mumbai',
    genreIds: ['leftfield', 'experimental'],
    bio: 'ARTIST BIO PENDING.',
    type: 'guest'
  },
  {
    id: 'artist-006',
    slug: 'selector-006',
    name: 'SELECTOR 006',
    cityId: 'kolkata',
    genreIds: ['disco', 'house'],
    bio: 'ARTIST BIO PENDING.',
    portrait: 'https://images.unsplash.com/photo-1558223696-857e4e8ea355?q=80&w=1974&auto=format&fit=crop',
    type: 'guest'
  }
];

export const getArtistById = (id: string) => mockArtists.find(a => a.id === id);
export const getArtistBySlug = (slug: string) => mockArtists.find(a => a.slug === slug);
export const getAllArtists = () => [...mockArtists];
export const filterArtists = (options: { cityId?: string, genreId?: string, type?: 'resident' | 'guest' }) => {
  return mockArtists.filter(artist => {
    if (options.cityId && artist.cityId !== options.cityId) return false;
    if (options.genreId && !artist.genreIds.includes(options.genreId)) return false;
    if (options.type && artist.type !== options.type) return false;
    return true;
  });
};
