'use client';

import { ProductVariant } from '../../types/commerce';
import { cn } from '../navigation/CustomCursor';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedId: string | null;
  onSelect: (variantId: string) => void;
}

export default function VariantSelector({ variants, selectedId, onSelect }: VariantSelectorProps) {
  if (!variants || variants.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
        SELECT VARIANT
      </span>
      <div className="flex flex-wrap gap-4">
        {variants.map(variant => {
          const isSelected = selectedId === variant.id;
          const isAvailable = variant.stockStatus !== 'out-of-stock';

          return (
            <button
              key={variant.id}
              disabled={!isAvailable}
              onClick={() => onSelect(variant.id)}
              className={cn(
                "font-mono text-sm tracking-widest uppercase py-2 transition-colors relative group",
                !isAvailable && "opacity-50 cursor-not-allowed line-through",
                isAvailable && !isSelected && "hover:text-brand-purple text-brand-muted",
                isSelected && "text-white font-bold"
              )}
              data-cursor={isAvailable ? "SELECT" : undefined}
            >
              {variant.name}
              {isSelected && (
                <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand-purple" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
