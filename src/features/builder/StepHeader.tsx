import { cx } from '../../utils';

interface StepHeaderProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  selectedCount: number;
  onClick: () => void;
}

export function StepHeader({
  stepNumber,
  totalSteps,
  title,
  icon,
  isOpen,
  selectedCount,
  onClick,
}: StepHeaderProps) {
  return (
    <div className="flex flex-col items-start w-full">
      <button
        type="button"
        aria-label={`${title} — Step ${stepNumber} of ${totalSteps}`}
        onClick={onClick}
        className="py-0 px-[15px] w-full cursor-pointer h-[10px] text-left"
      >
        <p className="text-[#484848] font-gilroyMedium text-[12px] leading-none tracking-[1.6px] uppercase">
          Step {stepNumber} of {totalSteps}
        </p>
      </button>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`${title} — Step ${stepNumber} of ${totalSteps}`}
        onClick={onClick}
        className={cx(
          'flex h-[67px] py-5 px-[15px] items-center gap-[3px] w-full mt-2',
          'step-header-btn',
          !isOpen && 'step-header-btn-closed',
          'cursor-pointer transition-colors duration-fast',
          'hover:bg-black/[0.02]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset',
        )}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="shrink-0 w-[26px] h-[26px] flex items-center justify-center text-ink-muted">
            {icon}
          </span>
          <span className="type-step-title w-full">{title}</span>
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-2">
          {selectedCount > 0 && (
            <span className="type-step-count">{selectedCount} selected</span>
          )}
          {isOpen
            ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 overflow-hidden relative">
              <path d="M5.59318 2.56961C5.79259 2.29044 6.2075 2.29044 6.40691 2.56962L10.4353 8.20938C10.6717 8.54032 10.4351 9 10.0284 9H1.9716C1.56491 9 1.32835 8.54031 1.56473 8.20938L5.59318 2.56961Z" fill="#4E2FD2" />
            </svg>
            : <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 overflow-hidden relative">
              <path d="M6.40682 9.43039C6.20741 9.70956 5.7925 9.70956 5.59309 9.43038L1.56472 3.79062C1.32834 3.45968 1.5649 3 1.97159 3L10.0284 3C10.4351 3 10.6716 3.45969 10.4353 3.79062L6.40682 9.43039Z" fill="#4E2FD2" />
            </svg>
          }
        </div>
      </button>
    </div>
  );
}
