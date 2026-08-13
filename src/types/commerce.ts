export interface ProductMedia {
  id: string;
  url: string;
  type: 'front' | 'back' | 'detail' | 'campaign';
  alt: string;
}

export interface ProductVariant {
  id: string;
  name: string; // e.g. "S", "M", "L", "ONE SIZE"
  sku: string;
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  priceOverride?: number; // In case an XXL costs more
}

export interface Product {
  id: string;
  slug: string;

  title: string;
  subtitle?: string; // e.g. "HEAVYWEIGHT COTTON"
  description?: string;

  dropId?: string;

  category: "tee" | "hoodie" | "cap" | "poster" | "sticker" | "tote" | "slipmat" | "other";

  media: ProductMedia[];
  variants: ProductVariant[];

  price?: number; // Base price. Optional in case it's not approved yet.
  currency: "INR";

  status: "draft" | "coming-soon" | "available" | "sold-out" | "archived";

  memberDiscountEligible?: boolean;
  featured?: boolean;
  
  // Custom metadata for the archive connection
  metadata?: {
    transmissionId?: string;
    cityId?: string;
    material?: string;
    fit?: string;
    print?: string;
    care?: string;
    dimensions?: string;
  };
}

export interface Drop {
  id: string;
  slug: string;
  title: string;
  index: number;
  releaseAt?: string; // ISO
  description?: string;
  productIds: string[];
  heroMedia?: string;
  status: "upcoming" | "live" | "archived";
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface OrderItem extends CartItem {
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  userId?: string;
  items: OrderItem[];
  subtotal: number;
  discount?: number;
  total: number;
  currency: "INR";
  status: "pending" | "paid" | "fulfilled" | "cancelled" | "refunded";
}
