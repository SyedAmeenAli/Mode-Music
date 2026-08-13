import { getSets } from '@/services/content';
import SetsClient from './SetsClient';

export const metadata = {
  title: 'ARCHIVE — MODE',
  description: 'Digital crate of recorded transmissions.',
};

export default async function SetsPage() {
  const sets = await getSets();

  return <SetsClient allSets={sets} />;
}
