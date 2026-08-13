import { isShopifyConfigured } from '../config/env';
import { 
  getAllProducts, 
  getProductById as getFixtureProductById, 
  getProductBySlug as getFixtureProductBySlug,
  mockDrops
} from '../data/shop';

export async function getProducts() {
  if (isShopifyConfigured) {
    // TODO: implement Shopify GraphQL fetching
    return getAllProducts();
  }
  return getAllProducts();
}

export async function getProduct(idOrSlug: string) {
  if (isShopifyConfigured) {
    // TODO: implement Shopify GraphQL fetching
    return getFixtureProductById(idOrSlug) || getFixtureProductBySlug(idOrSlug) || null;
  }
  return getFixtureProductById(idOrSlug) || getFixtureProductBySlug(idOrSlug) || null;
}

export async function getDrops() {
  if (isShopifyConfigured) {
    // TODO: implement Shopify GraphQL fetching for drops/collections
    return mockDrops;
  }
  return mockDrops;
}
