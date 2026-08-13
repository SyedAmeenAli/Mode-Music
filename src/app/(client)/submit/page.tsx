import { getGenres, getCities } from '@/services/content';
import SubmitMixClient from './SubmitMixClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SUBMIT MIX — MODE',
  description: 'Submit your transmission to the underground.',
};

export default async function SubmitMixPage() {
  const genres = await getGenres();
  const cities = await getCities();

  return <SubmitMixClient genres={genres} cities={cities} />;
}
