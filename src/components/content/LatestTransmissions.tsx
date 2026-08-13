import { getSets, getArtists } from '../../services/content';
import LatestTransmissionsClient from './LatestTransmissionsClient';

export default async function LatestTransmissions() {
  const allSets = await getSets();
  
  // get latest 5 published sets
  const latestSets = allSets
    .filter(s => s.status === 'published')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
    
  const allArtists = await getArtists();

  return <LatestTransmissionsClient latestSets={latestSets} allArtists={allArtists} />;
}
