import { CartItem } from '../../types/commerce';

/**
 * Creates a mock checkout session and returns a URL to redirect the user to.
 * In a real application, this would call your backend which creates a Shopify/Stripe/Razorpay
 * checkout session and returns the secure hosted URL.
 */
export async function createCheckoutSession(items: CartItem[]): Promise<string> {
  // Simulate network request to create a session
  await new Promise(resolve => setTimeout(resolve, 800));

  if (items.length === 0) {
    throw new Error('Cart is empty');
  }

  // We return a mock redirect URL that will just simulate success in our app for now
  // Since we aren't doing real payments, we'll route to /shop/success directly.
  return '/shop/success';
}
