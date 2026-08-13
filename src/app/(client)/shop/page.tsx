import { getProducts, getDrops } from '@/services/commerce';
import ShopClient from './ShopClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SHOP — MODE',
  description: 'Objects from the signal. Limited merchandise drops.',
};

export default async function ShopPage() {
  const products = await getProducts();
  const drops = await getDrops();

  return <ShopClient products={products} drops={drops} />;
}
