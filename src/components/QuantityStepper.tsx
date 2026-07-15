import { Minus, Plus } from "./Icons";
import { cx } from "../utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  locked?: boolean;
  size?: "card" | "review";
  label?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  locked = false,
  size = "card",
  label = "Quantity",
}: QuantityStepperProps) {
  const isAtMin = value <= min;
  const isAtMax = value >= max;

  const decrement = () => {
    if (!locked && !isAtMin) onChange(value - 1);
  };
  const increment = () => {
    if (!locked && !isAtMax) onChange(value + 1);
  };

  if (size === "card") {
    const decrementClass = locked
      ? "stepper-btn-locked"
      : isAtMin
        ? "stepper-btn-at-min"
        : "stepper-btn-active";

    const incrementClass = locked
      ? "stepper-btn-locked"
      : isAtMax
        ? cx("stepper-btn-active", "opacity-60", "cursor-not-allowed")
        : "stepper-btn-active";

    return (
      <div
        role="group"
        aria-label={label}
        className="flex items-center justify-between gap-2.5 rounded py-1 px-0 w-20"
      >
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={decrement}
          disabled={locked || isAtMin}
          className={decrementClass}
        >
          <Minus
            size={8}
            className={cx(
              locked
                ? "text-ink-muted"
                : isAtMin
                  ? "text-border-stepper-disabled"
                  : "text-price-active",
            )}
          />
        </button>

        <span
          aria-live="polite"
          aria-atomic="true"
          className="type-stepper-count select-none min-w-[1ch] text-center"
        >
          {value}
        </span>

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={increment}
          disabled={locked || isAtMax}
          className={incrementClass}
        >
          <Plus
            size={8}
            className={cx(locked ? "text-ink-muted" : "text-price-active")}
          />
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center justify-between py-1 px-0 rounded w-18"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={decrement}
        disabled={locked || isAtMin}
        className={cx(locked ? "stepper-btn-locked" : "stepper-btn-review")}
      >
        <Minus size={8} className="text-stepper-icon" />
      </button>

      <span
        aria-live="polite"
        aria-atomic="true"
        className="type-stepper-count-sm shrink-0 select-none w-2 text-center"
      >
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={increment}
        disabled={locked || isAtMax}
        className={cx(locked ? "stepper-btn-locked" : "stepper-btn-review")}
      >
        <Plus size={8} className="text-stepper-icon" />
      </button>
    </div>
  );
}
