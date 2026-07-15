import { ProductCard } from '../../components/ProductCard';
import type { Product } from '../../types';

interface CamerasStepProps {
  products: Product[];
  getQuantity: (productId: string, variantId: string | null) => number;
  setQuantity: (productId: string, variantId: string | null, next: number) => void;
  getActiveVariant: (productId: string) => string | null;
  setActiveVariant: (productId: string, variantId: string) => void;
}

export function CamerasStep({
  products,
  getQuantity,
  setQuantity,
  getActiveVariant,
  setActiveVariant,
}: CamerasStepProps) {
  const cameras = products.filter((p) => p.category === 'cameras');

  return (
    <div className="flex flex-wrap justify-center gap-3.75 w-full">
      {cameras.map((product) => {
        const activeVariantId =
          product.variants.length > 0
            ? (getActiveVariant(product.id) ?? product.defaultVariantId)
            : null;

        const quantity = getQuantity(product.id, activeVariantId);

        return (
          <div key={product.id} className="w-full sm:w-[calc(50%-7.5px)]">
            <ProductCard
              product={product}
              quantity={quantity}
              activeVariantId={activeVariantId}
              onQuantityChange={(next) => setQuantity(product.id, activeVariantId, next)}
              onVariantChange={(variantId) => setActiveVariant(product.id, variantId)}
              layout="horizontal"
            />
          </div>
        );
      })}
    </div>
  );
}
