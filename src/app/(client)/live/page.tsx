import { getCities, getGenres } from '@/services/content';
import LiveRoomClient from './LiveRoomClient';

export default async function LiveRoomPage() {
  const cities = await getCities();
  const genres = await getGenres();

  return <LiveRoomClient cities={cities} genres={genres} />;
}
