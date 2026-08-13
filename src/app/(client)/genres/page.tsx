import { getGenres, getSets } from '@/services/content';
import GenresClient from './GenresClient';

export const metadata = {
  title: 'FREQUENCIES — MODE',
  description: 'Pick your poison. Explore the archive by sound.',
};

export default async function GenresPage() {
  const genres = await getGenres();
  const sets = await getSets();

  return <GenresClient genres={genres} sets={sets} />;
}
