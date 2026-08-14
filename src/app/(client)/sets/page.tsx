import { getSets, getArtists, getCities } from '@/services/content';
import SetsClient from './SetsClient';

export const metadata = {
  title: 'ARCHIVE — MODE',
  description: 'Digital crate of recorded transmissions.',
};

export default async function SetsPage() {
  const [sets, artists, cities] = await Promise.all([getSets(), getArtists(), getCities()]);

  return <SetsClient allSets={sets} artists={artists} cities={cities} />;
}
