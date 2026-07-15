import { Badge } from "./Badge";
import { VariantSelector } from "./VariantSelector";
import { QuantityStepper } from "./QuantityStepper";
import { Price } from "./Price";
import type { Product } from "../types";
import { cx } from "../utils";

interface ProductCardProps {
  product: Product;
  quantity: number;
  activeVariantId: string | null;
  onQuantityChange: (next: number) => void;
  onVariantChange: (variantId: string) => void;
  layout?: "horizontal" | "vertical";
}

interface InfoProps {
  product: Product;
  quantity: number;
  activeVariantId: string | null;
  onQuantityChange: (next: number) => void;
  onVariantChange: (variantId: string) => void;
}

function ProductInfo({
  product,
  quantity,
  activeVariantId,
  onQuantityChange,
  onVariantChange,
}: InfoProps) {
  return (
    <div className="flex flex-col items-start gap-2.5 w-full">
      <div className="flex flex-col items-start gap-2 w-full">
        <h3 className="type-card-title w-full">{product.name}</h3>
        <p className="type-card-desc w-full">
          {product.description}{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="underline text-[#0000EE]"
          >
            Learn More
          </a>
        </p>
      </div>

      {product.variants.length > 0 && activeVariantId && (
        <div onClick={(e) => e.stopPropagation()}>
          <VariantSelector
            variants={product.variants}
            activeVariantId={activeVariantId}
            onSelect={onVariantChange}
          />
        </div>
      )}

      <div className="flex items-center gap-2.5 w-full">
        <div onClick={(e) => e.stopPropagation()}>
          <QuantityStepper
            value={quantity}
            onChange={onQuantityChange}
            locked={product.locked}
            size="card"
            label={`${product.name} quantity`}
          />
        </div>
        <div className="flex-1 flex justify-end">
          <Price
            price={product.price * (quantity || 1)}
            compareAtPrice={
              product.compareAtPrice != null
                ? product.compareAtPrice * (quantity || 1)
                : null
            }
            isFree={product.isFree}
            size="card"
          />
        </div>
      </div>
    </div>
  );
}

export function ProductCard({
  product,
  quantity,
  activeVariantId,
  onQuantityChange,
  onVariantChange,
  layout = "horizontal",
}: ProductCardProps) {
  const isSelected = quantity > 0;
  const activeVariant =
    product.variants.find((v) => v.id === activeVariantId) ?? null;
  const displayImage = activeVariant?.productImage ?? product.image;

  const handleCardClick = () => {
    if (product.locked) return;
    onQuantityChange(isSelected ? 0 : 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (product.locked) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onQuantityChange(isSelected ? 0 : 1);
    }
  };

  const sharedCardClass = cx(
    "rounded-card p-[11px] bg-surface overflow-hidden w-full transition-all duration-fast",
    isSelected ? "card-selected" : "card-unselected",
    !product.locked && "cursor-pointer",
  );

  if (layout === "vertical") {
    return (
      <article
        aria-label={product.name}
        aria-pressed={isSelected}
        role="button"
        tabIndex={product.locked ? -1 : 0}
        onClick={handleCardClick}
        onKeyDown={handleKeyDown}
        className={cx(
          "flex flex-col items-center gap-3.25 h-full",
          sharedCardClass,
        )}
      >
        <div className="relative w-full flex items-center justify-center min-h-30 max-h-40 overflow-hidden">
          <img
            src={displayImage}
            alt={product.name}
            className="object-contain w-full h-full max-h-40"
            loading="lazy"
          />
          {product.badge && (
            <div className="absolute left-0 top-0">
              <Badge label={product.badge} />
            </div>
          )}
        </div>
        <ProductInfo
          product={product}
          quantity={quantity}
          activeVariantId={activeVariantId}
          onQuantityChange={onQuantityChange}
          onVariantChange={onVariantChange}
        />
      </article>
    );
  }

  return (
    <article
      aria-label={product.name}
      aria-pressed={isSelected}
      role="button"
      tabIndex={product.locked ? -1 : 0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      className={cx("flex items-start gap-4.75", sharedCardClass)}
    >
      <div className="relative shrink-0 w-25.25">
        <img
          src={displayImage}
          alt={product.name}
          className="rounded-card-sm w-25.25 object-contain"
          style={{ minHeight: 100, maxHeight: 155 }}
          loading="lazy"
        />
        {product.badge && (
          <div className="absolute left-0 top-0">
            <Badge label={product.badge} />
          </div>
        )}
      </div>

      <div className="flex flex-col items-start gap-2.5 flex-1 min-w-0">
        <ProductInfo
          product={product}
          quantity={quantity}
          activeVariantId={activeVariantId}
          onQuantityChange={onQuantityChange}
          onVariantChange={onVariantChange}
        />
      </div>
    </article>
  );
}
