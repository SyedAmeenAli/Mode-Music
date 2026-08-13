export const env = {
  sanity: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-03-01',
    token: process.env.SANITY_API_READ_TOKEN,
  },
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
  shopify: {
    domain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
    storefrontToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    apiVersion: process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || '2024-01',
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

// Provider validation
export const isSanityConfigured = Boolean(env.sanity.projectId && env.sanity.dataset);
export const isSupabaseConfigured = Boolean(env.supabase.url && env.supabase.anonKey);
export const isShopifyConfigured = Boolean(env.shopify.domain && env.shopify.storefrontToken);

// Expose warnings on the server if running in production without providers
if (process.env.NODE_ENV === 'production') {
  if (!isSanityConfigured) console.warn('⚠️ Sanity is not configured. Falling back to fixtures in production.');
  if (!isSupabaseConfigured) console.warn('⚠️ Supabase is not configured. Auth and database interactions will be mocked.');
  if (!isShopifyConfigured) console.warn('⚠️ Shopify is not configured. Store will use preview data.');
}
