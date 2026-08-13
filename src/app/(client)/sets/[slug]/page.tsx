import { getSet, getSets, getArtists, getCities, getGenres } from '@/services/content';
import SetDetailClient from './SetDetailClient';
import { notFound } from 'next/navigation';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const set = await getSet(params.slug);
  if (!set) return { title: 'SIGNAL MISSING — MODE' };
  return { title: `${set.title} — MODE` };
}

export default async function SetDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const set = await getSet(params.slug);

  if (!set) {
    return notFound();
  }

  // Get all sets for computing related sets and next set
  const allSets = await getSets();
  
  // Basic recommendation logic for nextSet (simplified version of getRelatedSets)
  const relatedSets = allSets
    .filter(s => s.id !== set.id && s.status === 'published')
    .sort((a, b) => {
      // Very basic scoring: shared genres + shared artists
      let scoreA = 0;
      let scoreB = 0;
      
      a.genreIds.forEach(g => { if (set.genreIds.includes(g)) scoreA++; });
      b.genreIds.forEach(g => { if (set.genreIds.includes(g)) scoreB++; });
      
      a.artistIds.forEach(artist => { if (set.artistIds.includes(artist)) scoreA += 2; });
      b.artistIds.forEach(artist => { if (set.artistIds.includes(artist)) scoreB += 2; });
      
      return scoreB - scoreA;
    });

  const nextSet = relatedSets.length > 0 ? relatedSets[0] : null;

  const artists = await getArtists();
  const cities = await getCities();
  const genres = await getGenres();

  return <SetDetailClient set={set} nextSet={nextSet} allSets={allSets} artists={artists} cities={cities} genres={genres} />;
}
