'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../../types/commerce';
import { useAuth } from '../auth/AuthContext';
import { getEffectivePrice } from './pricing';
import { isShopifyConfigured } from '../../config/env';
import { shopifyFetch } from '../shopify/client';
import { createCartMutation, getCartQuery, addToCartMutation, updateCartMutation, removeFromCartMutation } from '../shopify/queries';

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addItem: (productId: string, variantId: string, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  checkoutUrl: string | null;
  products: Product[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const CART_STORAGE_KEY = 'mode_cart_state';

export function CartProvider({ children, initialProducts = [] }: { children: React.ReactNode, initialProducts?: Product[] }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [shopifyCartId, setShopifyCartId] = useState<string | null>(null);
  const { user } = useAuth();

  const loadShopifyCart = async (cartId: string) => {
    try {
      const { body } = await shopifyFetch({ query: getCartQuery, variables: { cartId } });
      const cart = body.data?.cart;
      if (cart) {
        setCheckoutUrl(cart.checkoutUrl);
        const mappedItems = cart.lines.edges.map((e: any) => ({
          productId: e.node.merchandise.product.handle, // storing handle or ID
          variantId: e.node.merchandise.id,
          quantity: e.node.quantity,
          shopifyLineId: e.node.id, // Keep track of line ID for updates
        }));
        setItems(mappedItems);
      } else {
        // Cart might have expired
        localStorage.removeItem('mode_shopify_cart_id');
        setShopifyCartId(null);
      }
    } catch (e) {
      console.error("Failed to load shopify cart", e);
    }
  };

  // Load from local storage on mount
  useEffect(() => {
    try {
      if (isShopifyConfigured) {
        const storedCartId = localStorage.getItem('mode_shopify_cart_id');
        if (storedCartId) {
          setShopifyCartId(storedCartId);
          loadShopifyCart(storedCartId);
        }
      } else {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        if (stored) {
          setItems(JSON.parse(stored));
        }
      }
    } catch (e) {
      console.error('Failed to load cart');
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (isLoaded && !isShopifyConfigured) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addItem = async (productId: string, variantId: string, quantity: number = 1) => {
    if (isShopifyConfigured) {
      try {
        let currentCartId = shopifyCartId;
        if (!currentCartId) {
          // Create new cart
          const { body } = await shopifyFetch({
            query: createCartMutation,
            variables: { lineItems: [{ merchandiseId: variantId, quantity }] }
          });
          const cart = body.data?.cartCreate?.cart;
          if (cart) {
            currentCartId = cart.id;
            setShopifyCartId(currentCartId);
            if (currentCartId) {
              localStorage.setItem('mode_shopify_cart_id', currentCartId);
            }
            setCheckoutUrl(cart.checkoutUrl);
            if (currentCartId) {
              await loadShopifyCart(currentCartId);
            }
          }
        } else {
          // Add to existing cart
          await shopifyFetch({
            query: addToCartMutation,
            variables: { cartId: currentCartId, lines: [{ merchandiseId: variantId, quantity }] }
          });
          await loadShopifyCart(currentCartId);
        }
      } catch (e) {
        console.error("Failed to add to shopify cart", e);
      }
    } else {
      setItems(current => {
        const existing = current.find(i => i.productId === productId && i.variantId === variantId);
        if (existing) {
          return current.map(i => 
            i === existing ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [...current, { productId, variantId, quantity }];
      });
    }
    setIsCartOpen(true);
  };

  const removeItem = async (productId: string, variantId: string) => {
    if (isShopifyConfigured && shopifyCartId) {
      const item = items.find(i => i.variantId === variantId);
      if (item && (item as any).shopifyLineId) {
        await shopifyFetch({
          query: removeFromCartMutation,
          variables: { cartId: shopifyCartId, lineIds: [(item as any).shopifyLineId] }
        });
        await loadShopifyCart(shopifyCartId);
      }
    } else {
      setItems(current => current.filter(i => !(i.productId === productId && i.variantId === variantId)));
    }
  };

  const updateQuantity = async (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    
    if (isShopifyConfigured && shopifyCartId) {
      const item = items.find(i => i.variantId === variantId);
      if (item && (item as any).shopifyLineId) {
        await shopifyFetch({
          query: updateCartMutation,
          variables: { cartId: shopifyCartId, lines: [{ id: (item as any).shopifyLineId, quantity }] }
        });
        await loadShopifyCart(shopifyCartId);
      }
    } else {
      setItems(current => 
        current.map(i => 
          (i.productId === productId && i.variantId === variantId) ? { ...i, quantity } : i
        )
      );
    }
  };

  const clearCart = () => {
    if (isShopifyConfigured) {
      localStorage.removeItem('mode_shopify_cart_id');
      setShopifyCartId(null);
      setCheckoutUrl(null);
    }
    setItems([]);
  };

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const cartSubtotal = items.reduce((total, item) => {
    const product = initialProducts.find(p => p.id === item.productId || p.slug === item.productId);
    if (!product) return total;
    const variant = product.variants.find(v => v.id === item.variantId);
    
    const effectivePrice = getEffectivePrice(product, user, variant?.priceOverride) || 0;
    return total + (effectivePrice * item.quantity);
  }, 0);

  return (
    <CartContext.Provider value={{
      items, isCartOpen, setIsCartOpen, addItem, removeItem, updateQuantity, clearCart, cartCount, cartSubtotal, checkoutUrl, products: initialProducts
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
