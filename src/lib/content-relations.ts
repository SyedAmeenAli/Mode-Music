import { getSets, getArtists, getGenres } from '../services/content';
import type { BroadcastSet, Artist, City, Genre } from '../types/broadcast';

// Get Sets
export const getSetsByArtist = async (artistId: string): Promise<BroadcastSet[]> => {
  const sets = await getSets();
  return sets.filter(s => s.status === 'published' && s.artistIds.includes(artistId));
};

export const getSetsByCity = async (cityId: string): Promise<BroadcastSet[]> => {
  const sets = await getSets();
  return sets.filter(s => s.status === 'published' && s.cityId === cityId);
};

export const getSetsByGenre = async (genreId: string): Promise<BroadcastSet[]> => {
  const sets = await getSets();
  return sets.filter(s => s.status === 'published' && s.genreIds.includes(genreId));
};

// Get Artists
export const getArtistsByCity = async (cityId: string): Promise<Artist[]> => {
  const artists = await getArtists();
  return artists.filter(a => a.cityId === cityId);
};

export const getArtistsByGenre = async (genreId: string): Promise<Artist[]> => {
  const artists = await getArtists();
  return artists.filter(a => a.genreIds.includes(genreId));
};

// Derived Counts & Lists
export const getArchiveDerivedSoundProfile = async (cityId: string): Promise<{ genre: Genre, count: number }[]> => {
  const citySets = await getSetsByCity(cityId);
  const counts: Record<string, number> = {};
  
  citySets.forEach(set => {
    set.genreIds.forEach(g => {
      counts[g] = (counts[g] || 0) + 1;
    });
  });

  const allGenres = await getGenres();

  return Object.entries(counts)
    .map(([genreId, count]) => ({
      genre: allGenres.find(g => g.id === genreId)!,
      count
    }))
    .filter(item => item.genre)
    .sort((a, b) => b.count - a.count);
};

// Related Entities
export const getRelatedGenres = async (genreId: string, limit = 4): Promise<Genre[]> => {
  // A simplistic relation based on co-occurrence in sets
  const genreSets = await getSetsByGenre(genreId);
  const relatedCounts: Record<string, number> = {};
  
  genreSets.forEach(set => {
    set.genreIds.forEach(g => {
      if (g !== genreId) {
        relatedCounts[g] = (relatedCounts[g] || 0) + 1;
      }
    });
  });

  const allGenres = await getGenres();

  return Object.entries(relatedCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([gId]) => allGenres.find(g => g.id === gId)!)
    .filter(Boolean);
};
