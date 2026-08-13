import { getCities, getSets } from '@/services/content';
import CitiesClient from './CitiesClient';

export const metadata = {
  title: 'CITIES — MODE',
  description: 'Underground frequencies across India.',
};

export default async function CitiesPage() {
  const cities = await getCities();
  const sets = await getSets();

  return <CitiesClient cities={cities} sets={sets} />;
}
