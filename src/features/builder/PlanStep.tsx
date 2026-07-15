import { WyzeShieldIcon } from "../../components/Icons";
import { cx, formatPrice } from "../../utils";
import type { Plan } from "../../types";

interface PlanStepProps {
  plans: Plan[];
  getPlanQuantity: (planId: string) => number;
  setPlanQuantity: (planId: string, next: number) => void;
}

export function PlanStep({
  plans,
  getPlanQuantity,
  setPlanQuantity,
}: PlanStepProps) {
  const handleSelect = (planId: string) => {
    const current = getPlanQuantity(planId);
    if (current > 0) {
      setPlanQuantity(planId, 0);
    } else {
      plans.forEach((p) => {
        if (p.id !== planId) setPlanQuantity(p.id, 0);
      });
      setPlanQuantity(planId, 1);
    }
  };

  return (
    <div className="flex flex-col gap-[15px] w-full">
      {plans.map((plan) => {
        const isSelected = getPlanQuantity(plan.id) > 0;
        return (
          <button
            key={plan.id}
            type="button"
            onClick={() => handleSelect(plan.id)}
            aria-pressed={isSelected}
            className={cx(
              "flex items-center justify-between w-full p-[15px]",
              "rounded-card bg-surface transition-all duration-fast text-left cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              isSelected ? "plan-selected" : "plan-unselected",
            )}
          >
            <div className="flex items-center gap-[3px]">
              <WyzeShieldIcon size={20} />
              <span className="type-plan-name ml-1">
                {plan.name.includes(" ") ? (
                  <>
                    <span className="text-[#0B0D10]">
                      {plan.name.split(" ")[0]}
                    </span>{" "}
                    <span>{plan.name.split(" ").slice(1).join(" ")}</span>
                  </>
                ) : (
                  plan.name
                )}
              </span>
            </div>

            <div className="flex flex-col items-end">
              {plan.compareAtPrice != null && (
                <span className="type-review-strike">
                  {formatPrice(plan.compareAtPrice)}
                  {plan.priceSuffix}
                </span>
              )}
              <span className="type-review-price">
                {formatPrice(plan.price)}
                {plan.priceSuffix}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
