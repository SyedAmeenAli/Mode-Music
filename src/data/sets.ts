import type { BroadcastSet } from '../types/broadcast';

// Mock Sets Database
export const mockSets: BroadcastSet[] = [
  {
    id: "set-001",
    slug: "transmission-001",
    title: "TRANSMISSION 001",
    artistIds: ["artist-001"],
    cityId: "mumbai",
    genreIds: ["house", "breaks"],
    date: "13.08.26",
    duration: 3522, // 58:42
    youtubeVideoId: process.env.NEXT_PUBLIC_DEFAULT_YOUTUBE_LIVE_ID || "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop",
    description: "The inaugural broadcast from Mumbai. A deep dive into leftfield house and breaks, setting the foundation for the network.",
    status: "published",
    featured: true,
    tracklist: [
      { id: "t1", artist: "SELECTOR 001", title: "UNKNOWN ID", timestamp: "00:00:00" },
      { id: "t2", artist: "VARUN", title: "ACID MORNING DUB", label: "MODE", timestamp: "00:12:34" },
      { id: "t3", artist: "SYSTEM", title: "BREAKOUT", timestamp: "00:45:10" }
    ],
    transmissionId: "live-001"
  },
  {
    id: "set-002",
    slug: "selector-002",
    title: "SELECTOR 002",
    artistIds: ["artist-002"],
    cityId: "delhi",
    genreIds: ["techno", "experimental"],
    date: "10.08.26",
    duration: 4200, // 01:10:00
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop",
    description: "Heavy, industrial techno from the capital. A relentless hour.",
    status: "published",
    featured: false,
    tracklist: []
  },
  {
    id: "set-003",
    slug: "transmission-002",
    title: "TRANSMISSION 002",
    artistIds: ["artist-004"],
    cityId: "goa",
    genreIds: ["ambient", "experimental"],
    date: "05.08.26",
    duration: 5400, // 01:30:00
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    description: "A sunrise session recorded on the coast. Ninety minutes of ambient textures and experimental soundscapes.",
    status: "published",
    featured: true
  },
  {
    id: "set-004",
    slug: "selector-003",
    title: "SELECTOR 003",
    artistIds: ["artist-003"],
    cityId: "bengaluru",
    genreIds: ["uk-garage", "bass"],
    date: "01.08.26",
    duration: 3600,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1559336197-dd81e5b881b5?q=80&w=2000&auto=format&fit=crop",
    description: "Bangalore's bass scene represented. Rapid-fire UKG and heavy bassline.",
    status: "published",
    featured: false
  },
  {
    id: "set-005",
    slug: "archive-001",
    title: "ARCHIVE DIVE 01",
    artistIds: ["artist-006"],
    cityId: "kolkata",
    genreIds: ["disco", "house"],
    date: "25.07.26",
    duration: 7200,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1470229722913-7c092bce856b?q=80&w=2070&auto=format&fit=crop",
    description: "Digging through the crates for rare Indian disco and classic house cuts.",
    status: "published",
    featured: false
  },
  {
    id: "set-006",
    slug: "transmission-003",
    title: "TRANSMISSION 003",
    artistIds: ["artist-001"],
    cityId: "mumbai",
    genreIds: ["techno"],
    date: "20.07.26",
    duration: 3800,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=2071&auto=format&fit=crop",
    description: "Peak-time techno from the warehouse.",
    status: "published",
    featured: true
  },
  {
    id: "set-007",
    slug: "selector-004",
    title: "SELECTOR 004",
    artistIds: ["artist-002"],
    cityId: "delhi",
    genreIds: ["breaks", "leftfield"],
    date: "15.07.26",
    duration: 4100,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?q=80&w=2076&auto=format&fit=crop",
    description: "Leftfield breaks and fragmented rhythms.",
    status: "published",
    featured: false
  },
  {
    id: "set-008",
    slug: "transmission-004",
    title: "TRANSMISSION 004",
    artistIds: ["artist-004"],
    cityId: "goa",
    genreIds: ["psytrance", "house"],
    date: "10.07.26",
    duration: 4500,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop",
    description: "A special set bridging early trance with contemporary house.",
    status: "published",
    featured: true
  },
  {
    id: "set-009",
    slug: "selector-005",
    title: "SELECTOR 005",
    artistIds: ["artist-003"],
    cityId: "bengaluru",
    genreIds: ["drum-and-bass"],
    date: "05.07.26",
    duration: 3600,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1559336197-dd81e5b881b5?q=80&w=2000&auto=format&fit=crop",
    description: "High-BPM rollers and liquid DnB.",
    status: "published",
    featured: false
  },
  {
    id: "set-010",
    slug: "transmission-005",
    title: "TRANSMISSION 005",
    artistIds: ["artist-005"],
    cityId: "mumbai",
    genreIds: ["ambient"],
    date: "01.07.26",
    duration: 3600,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    description: "Deep listening session.",
    status: "published",
    featured: false
  },
  {
    id: "set-011",
    slug: "archive-002",
    title: "ARCHIVE DIVE 02",
    artistIds: ["artist-001"],
    cityId: "mumbai",
    genreIds: ["house", "uk-garage"],
    date: "25.06.26",
    duration: 4800,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1470229722913-7c092bce856b?q=80&w=2070&auto=format&fit=crop",
    description: "90s house and early garage selections.",
    status: "published",
    featured: false
  },
  {
    id: "set-012",
    slug: "transmission-006",
    title: "TRANSMISSION 006",
    artistIds: ["artist-002"],
    cityId: "delhi",
    genreIds: ["techno", "bass"],
    date: "20.06.26",
    duration: 4000,
    youtubeVideoId: "jNQXAC9IVRw",
    poster: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=2071&auto=format&fit=crop",
    description: "Heavy low-end exploration.",
    status: "published",
    featured: true
  }
];

export const getAllSets = () => mockSets.filter(s => s.status === 'published');

export const getSetBySlug = (slug: string) => mockSets.find(s => s.slug === slug);

export const getFeaturedSets = () => mockSets.filter(s => s.featured && s.status === 'published');

export const getLatestSets = (limit = 3) => {
  return [...mockSets]
    .filter(s => s.status === 'published')
    // In a real app we'd parse the date strings properly to sort
    .slice(0, limit);
};

export const searchSets = (query: string) => {
  if (!query) return getAllSets();
  const lowerQuery = query.toLowerCase();
  
  return mockSets.filter(set => {
    if (set.status !== 'published') return false;
    
    return (
      set.title.toLowerCase().includes(lowerQuery) ||
      set.artistIds.some(a => a.toLowerCase().includes(lowerQuery)) ||
      set.cityId.toLowerCase().includes(lowerQuery) ||
      set.genreIds.some(g => g.toLowerCase().includes(lowerQuery)) ||
      set.slug.toLowerCase().includes(lowerQuery) ||
      set.id.toLowerCase().includes(lowerQuery)
    );
  });
};

export const filterSets = (sets: BroadcastSet[], filters: { genres?: string[], cities?: string[] }) => {
  return sets.filter(set => {
    let matchesGenre = true;
    let matchesCity = true;

    if (filters.genres && filters.genres.length > 0) {
      matchesGenre = filters.genres.some(g => set.genreIds.includes(g));
    }
    
    if (filters.cities && filters.cities.length > 0) {
      matchesCity = filters.cities.includes(set.cityId);
    }

    return matchesGenre && matchesCity;
  });
};

export const getRelatedSets = (currentSet: BroadcastSet, limit = 4): BroadcastSet[] => {
  const allSets = getAllSets().filter(s => s.id !== currentSet.id);
  
  // Score-based deterministic relation
  const scoredSets = allSets.map(set => {
    let score = 0;
    
    // Same artist +3
    if (set.artistIds.some(a => currentSet.artistIds.includes(a))) score += 3;
    
    // Same genre +2 per match
    const genreMatches = set.genreIds.filter(g => currentSet.genreIds.includes(g)).length;
    score += (genreMatches * 2);
    
    // Same city +1
    if (set.cityId === currentSet.cityId) score += 1;
    
    // Manual relation +5
    if (currentSet.relatedSetIds?.includes(set.id)) score += 5;

    return { set, score };
  });

  // Sort by score descending, then by ID for deterministic tie-breaking
  scoredSets.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.set.id.localeCompare(b.set.id);
  });

  return scoredSets.slice(0, limit).map(s => s.set);
};

export const extractAllGenres = (): string[] => {
  const genres = new Set<string>();
  mockSets.forEach(s => {
    s.genreIds.forEach(g => genres.add(g));
  });
  return Array.from(genres).sort();
};

export const extractAllCities = (): string[] => {
  const cities = new Set<string>();
  mockSets.forEach(s => cities.add(s.cityId));
  return Array.from(cities).sort();
};
