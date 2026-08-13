import { getAllEvents } from '@/lib/events';
import { getCities } from '@/services/content';
import EventsClient from './EventsClient';

export const metadata = {
  title: 'IRL — MODE',
  description: 'Physical transmissions across India.',
};

export default async function EventsPage() {
  const events = await getAllEvents();
  const cities = await getCities();

  return <EventsClient events={events} cities={cities} />;
}
