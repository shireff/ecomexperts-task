import { StepHeader } from "./StepHeader";
import { Button } from "../../components/Button";
import { cx } from "../../utils";

interface AccordionStepProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  selectedCount: number;
  nextLabel: string | null;
  onToggle: () => void;
  onNext: () => void;
  children: React.ReactNode;
}

export function AccordionStep({
  stepNumber,
  totalSteps,
  title,
  icon,
  isOpen,
  selectedCount,
  nextLabel,
  onToggle,
  onNext,
  children,
}: AccordionStepProps) {
  return (
    <section
      aria-label={`Step ${stepNumber}: ${title}`}
      className={cx("w-full p-3.75", isOpen ? "step-open" : "step-closed")}
    >
      <StepHeader
        stepNumber={stepNumber}
        totalSteps={totalSteps}
        title={title}
        icon={icon}
        isOpen={isOpen}
        selectedCount={selectedCount}
        onClick={onToggle}
      />

      <div
        aria-hidden={!isOpen}
        className={cx(
          "grid transition-[grid-template-rows] duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden min-h-0">
          <div className="flex py-5 flex-col items-start gap-3.75 w-full">
            {children}

            {nextLabel && (
              <div className="flex self-stretch justify-center">
                <Button variant="outline" onClick={onNext}>
                  {nextLabel}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
