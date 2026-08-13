import { Product } from '../../types/commerce';
import { User } from '../../types/user';
import { membershipBenefits } from '../../config/membership';

// Basic INR Formatter
export const formatPrice = (price?: number): string => {
  if (price === undefined || price === null) return '₹ —';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

// Calculates price considering membership tier
export const getEffectivePrice = (product: Product, user?: User | null, variantPriceOverride?: number): number | undefined => {
  let basePrice = variantPriceOverride ?? product.price;
  
  if (basePrice === undefined) return undefined;

  // Apply member discount if eligible and active member
  if (product.memberDiscountEligible && membershipBenefits.merchDiscountPercent) {
    if (user?.membership.tier === 'member' || user?.membership.tier === 'annual') {
      const discount = basePrice * (membershipBenefits.merchDiscountPercent / 100);
      basePrice = Math.floor(basePrice - discount);
    }
  }

  return basePrice;
};

// Returns raw discount amount if they were to buy it
export const getMemberDiscountAmount = (product: Product, user?: User | null, variantPriceOverride?: number): number => {
  const basePrice = variantPriceOverride ?? product.price;
  if (!basePrice || !product.memberDiscountEligible || !membershipBenefits.merchDiscountPercent) return 0;
  
  if (user?.membership.tier === 'member' || user?.membership.tier === 'annual') {
    return Math.floor(basePrice * (membershipBenefits.merchDiscountPercent / 100));
  }
  
  return 0;
};
