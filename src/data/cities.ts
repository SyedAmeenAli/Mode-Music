import type { City } from '../types/broadcast';

export const mockCities: City[] = [
  {
    id: 'mumbai',
    slug: 'mumbai',
    name: 'MUMBAI',
    code: 'BOM',
    latitude: 19.0760,
    longitude: 72.8777,
    description: 'The epicenter. Fast, unrelenting, and constantly in motion.',
    heroMedia: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'delhi',
    slug: 'new-delhi',
    name: 'NEW DELHI',
    code: 'DEL',
    latitude: 28.6139,
    longitude: 77.2090,
    description: 'Heavy bass and experimental frequencies echoing through warehouse spaces.',
    heroMedia: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'bengaluru',
    slug: 'bengaluru',
    name: 'BENGALURU',
    code: 'BLR',
    latitude: 12.9716,
    longitude: 77.5946,
    description: 'The technological edge. High fidelity sound systems and technical programming.',
    heroMedia: 'https://images.unsplash.com/photo-1616851214040-410a8d6729a5?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'goa',
    slug: 'goa',
    name: 'GOA',
    code: 'GOI',
    latitude: 15.2993,
    longitude: 74.1240,
    description: 'The spiritual origin. Open-air acoustics and psychedelic endurance.',
    heroMedia: 'https://images.unsplash.com/photo-1605331575822-77714578b8a5?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'kolkata',
    slug: 'kolkata',
    name: 'KOLKATA',
    code: 'CCU',
    latitude: 22.5726,
    longitude: 88.3639,
    description: 'Deep cuts and cultural crossovers.',
    heroMedia: 'https://images.unsplash.com/photo-1558223696-857e4e8ea355?q=80&w=1974&auto=format&fit=crop'
  }
];

export const getCityById = (id: string) => mockCities.find(c => c.id === id);
export const getCityBySlug = (slug: string) => mockCities.find(c => c.slug === slug);
export const getAllCities = () => [...mockCities];
