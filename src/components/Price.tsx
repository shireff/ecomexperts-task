import { formatPrice } from "../utils";

interface PriceProps {
  price: number;
  compareAtPrice?: number | null;
  isFree?: boolean;
  suffix?: string;
  size?: "card" | "review" | "review-lg";
}

export function Price({
  price,
  compareAtPrice,
  isFree = false,
  suffix = "",
  size = "card",
}: PriceProps) {
  const activeLabel = isFree ? "FREE" : `${formatPrice(price)}${suffix}`;

  if (size === "card") {
    return (
      <div className="flex flex-col justify-center items-end gap-0.75">
        {compareAtPrice != null && (
          <span className="type-price-strike">
            {formatPrice(compareAtPrice)}
            {suffix}
          </span>
        )}
        <span className="type-price-active">{activeLabel}</span>
      </div>
    );
  }

  if (size === "review-lg") {
    return (
      <div className="flex items-baseline gap-2">
        {compareAtPrice != null && (
          <span className="type-total-strike">
            {formatPrice(compareAtPrice)}
          </span>
        )}
        <span className="type-total-price">{activeLabel}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-end">
      {compareAtPrice != null && (
        <span className="type-review-strike">
          {formatPrice(compareAtPrice)}
          {suffix}
        </span>
      )}
      <span className="type-review-price">{activeLabel}</span>
    </div>
  );
}
