import { getScheduleEntries, getArtists, getCities } from '../../services/content';
import SchedulePreviewClient from './SchedulePreviewClient';

export default async function SchedulePreview() {
  const schedule = (await getScheduleEntries())
    .filter(e => e.status !== 'completed' && e.status !== 'cancelled')
    .slice(0, 4);

  const artists = await getArtists();
  const cities = await getCities();

  return <SchedulePreviewClient schedule={schedule} artists={artists} cities={cities} />;
}
