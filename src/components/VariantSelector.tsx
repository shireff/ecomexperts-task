import type { ProductVariant } from '../types';
import { cx } from '../utils';

interface VariantSelectorProps {
  variants: ProductVariant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  activeVariantId,
  onSelect,
}: VariantSelectorProps) {
  if (variants.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5 flex-wrap" role="radiogroup" aria-label="Color">
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId;
        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={variant.label}
            onClick={() => onSelect(variant.id)}
            className={cx(
              'flex items-center justify-center gap-0.5 py-px px-0.75 rounded-chip h-6.5 w-16.25',
              'transition-colors duration-fast',
              'focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1',
              isActive ? 'chip-active' : 'chip-inactive',
            )}
          >
            <img
              src={variant.swatchImage}
              alt={variant.label}
              className="shrink-0 rounded-card-sm w-7 h-7 object-cover"
            />
            <span className="type-chip-label">{variant.label}</span>
          </button>
        );
      })}
    </div>
  );
}
