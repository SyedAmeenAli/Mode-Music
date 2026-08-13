import { getCities } from '../../services/content';
import NowNextRailClient from './NowNextRailClient';

export default async function NowNextRail() {
  const cities = await getCities();
  return <NowNextRailClient cities={cities} />;
}
