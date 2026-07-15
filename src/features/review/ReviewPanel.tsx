import { QuantityStepper } from "../../components/QuantityStepper";
import { WyzeShieldIcon, TruckIcon } from "../../components/Icons";
import { Button } from "../../components/Button";
import { formatPrice } from "../../utils";
import { SHIPPING, FINANCING_LABEL, SAVINGS_TEMPLATE } from "../../constants";
import type { ReviewLineItem, CategoryId } from "../../types";

interface ReviewPanelProps {
  items: ReviewLineItem[];
  totals: { total: number; compareTotal: number; savings: number };
  onQuantityChange: (item: ReviewLineItem, next: number) => void;
  onCheckout: () => void;
  onSaveForLater: () => void;
}

const CATEGORY_ORDER: CategoryId[] = [
  "cameras",
  "sensors",
  "accessories",
  "plan",
];
const CATEGORY_LABELS: Record<CategoryId, string> = {
  cameras: "Cameras",
  sensors: "Sensors",
  accessories: "Accessories",
  plan: "Plan",
};

function ReviewLineItemRow({
  item,
  onQuantityChange,
}: {
  item: ReviewLineItem;
  onQuantityChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <img
          src={item.thumbnailSrc}
          alt={item.displayName}
          className="shrink-0 rounded-card-sm w-[41px] h-[41px] object-contain"
          loading="lazy"
        />
        <p className="type-review-name flex-1 min-w-0">{item.displayName}</p>
        <div className="shrink-0">
          <QuantityStepper
            value={item.quantity}
            onChange={onQuantityChange}
            locked={item.locked}
            size="review"
            label={`${item.displayName} quantity`}
          />
        </div>
      </div>

      <div className="flex flex-col justify-center items-end shrink-0 min-w-[56px]">
        {item.compareAtPrice != null && (
          <span className="type-review-strike">
            {formatPrice(item.compareAtPrice * item.quantity)}
          </span>
        )}
        <span className="type-review-price">
          {item.isFree ? "FREE" : formatPrice(item.price * item.quantity)}
        </span>
      </div>
    </div>
  );
}

function PlanRow({ item }: { item: ReviewLineItem }) {
  return (
    <div className="flex justify-between items-center w-full gap-3">
      <div className="flex items-center gap-[3px]">
        <WyzeShieldIcon size={24} />
        <span className="type-plan-name ml-1">
          {item.name.includes(" ") ? (
            <>
              <span className="text-[#0B0D10]">{item.name.split(" ")[0]}</span>{" "}
              <span>{item.name.split(" ").slice(1).join(" ")}</span>
            </>
          ) : (
            item.name
          )}
        </span>
      </div>
      <div className="flex flex-col items-end shrink-0">
        {item.compareAtPrice != null && (
          <span className="type-review-strike">
            {formatPrice(item.compareAtPrice)}/mo
          </span>
        )}
        <span className="type-review-price">{formatPrice(item.price)}/mo</span>
      </div>
    </div>
  );
}

function ShippingRow() {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="shrink-0 flex items-center justify-center rounded-card-sm bg-surface w-[41px] h-[41px]">
          <TruckIcon size={30} className="text-accent-green" />
        </div>
        <p className="type-review-name">{SHIPPING.label}</p>
      </div>
      <div className="flex flex-col items-end shrink-0 min-w-[56px]">
        <span className="type-review-strike">
          {formatPrice(SHIPPING.compareAtPrice)}
        </span>
        <span className="type-review-price">FREE</span>
      </div>
    </div>
  );
}

export function ReviewPanel({
  items,
  totals,
  onQuantityChange,
  onCheckout,
  onSaveForLater,
}: ReviewPanelProps) {
  const { total, compareTotal, savings } = totals;

  const grouped = CATEGORY_ORDER.reduce<Record<string, ReviewLineItem[]>>(
    (acc, cat) => {
      acc[cat] = items.filter((i) => i.category === cat);
      return acc;
    },
    {} as Record<string, ReviewLineItem[]>,
  );

  return (
    <aside
      aria-label="Your security system review"
      className="review-panel w-full"
    >
      <div className="px-[15px] pt-0 w-full">
        <p className="type-review-meta">Review</p>
      </div>

      <div className="flex pt-5 pr-5 pb-[31px] pl-5 flex-col items-start gap-2.5 w-full overflow-hidden">
        <div className="flex flex-col items-start gap-[5px] w-full">
          <h2 className="type-review-heading">Your security system</h2>
          <p className="type-review-sub w-full">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5 w-full">
          {CATEGORY_ORDER.map((cat) => {
            const catItems = grouped[cat];
            if (!catItems || catItems.length === 0) return null;

            return (
              <div key={cat} className="review-divider w-full">
                <p className="type-review-category mb-2">
                  {CATEGORY_LABELS[cat]}
                </p>
                <div className="flex flex-col items-start gap-3 w-full">
                  {cat === "plan"
                    ? catItems.map((item) => (
                        <PlanRow key={item.key} item={item} />
                      ))
                    : catItems.map((item) => (
                        <ReviewLineItemRow
                          key={item.key}
                          item={item}
                          onQuantityChange={(next) =>
                            onQuantityChange(item, next)
                          }
                        />
                      ))}
                </div>
              </div>
            );
          })}

          <div className="review-divider w-full">
            <ShippingRow />
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 w-full">
          <div className="flex justify-between items-center w-full gap-3">
            <img
              src="/Satisfaction Badge-05 1.png"
              alt="30-day satisfaction guarantee"
              className="w-[78px] h-[78px] shrink-0 object-contain"
              loading="lazy"
            />
            <div className="flex flex-col justify-center items-end gap-2 flex-1">
              <p className="financing-label">{FINANCING_LABEL}</p>
              <div className="flex items-baseline gap-2">
                {compareTotal > total && (
                  <span className="type-total-strike">
                    {formatPrice(compareTotal)}
                  </span>
                )}
                <span className="type-total-price">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <div className="flex pt-2.5 flex-col items-start gap-1 w-full">
            {savings > 0.005 && (
              <p className="type-savings w-full">
                {SAVINGS_TEMPLATE(formatPrice(savings))}
              </p>
            )}
            <Button
              variant="primary"
              fullWidth
              onClick={onCheckout}
              className="max-w-[350px] mx-auto"
            >
              Checkout
            </Button>
          </div>

          <button
            type="button"
            onClick={onSaveForLater}
            className="type-save-link w-full hover:underline cursor-pointer"
          >
            Save my system for later
          </button>
        </div>
      </div>
    </aside>
  );
}
