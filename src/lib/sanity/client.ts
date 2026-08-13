import { createClient } from 'next-sanity';
import { env } from '../../config/env';

export const client = createClient({
  projectId: env.sanity.projectId || 'fallback-id',
  dataset: env.sanity.dataset || 'production',
  apiVersion: env.sanity.apiVersion,
  useCdn: false, // Set to false if statically generating pages, using ISR or tag-based revalidation
});
