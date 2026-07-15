import { Button } from "../../components/Button";

interface CheckoutModalProps {
  onDismiss: () => void;
}

export function CheckoutModal({ onDismiss }: CheckoutModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order confirmed"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onDismiss}
        aria-hidden="true"
      />

      <div className="relative bg-surface rounded-card p-8 max-w-sm w-full flex flex-col items-center gap-5 shadow-card z-10">
        <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 13l4 4L19 7"
              stroke="var(--color-brand)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="type-review-heading">Order confirmed!</h2>
          <p className="type-review-sub">
            Thank you for building your security system. We'd send you a
            confirmation email in a real checkout flow.
          </p>
        </div>

        <Button variant="primary" fullWidth onClick={onDismiss}>
          Continue shopping
        </Button>
      </div>
    </div>
  );
}
