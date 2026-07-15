import { AccordionStep } from './AccordionStep';
import { CamerasStep } from './CamerasStep';
import { PlanStep } from './PlanStep';
import { SensorsStep } from './SensorsStep';
import { AccessoriesStep } from './AccessoriesStep';
import {
  CameraIcon,
  ShieldIcon,
  SensorIcon,
  ProtectionIcon,
} from '../../components/Icons';
import type { Product, Plan, Category } from '../../types';

interface BuilderProps {
  categories: Category[];
  products: Product[];
  plans: Plan[];
  openStep: number;
  selectedCountByStep: Record<number, number>;
  getQuantity: (productId: string, variantId: string | null) => number;
  setQuantity: (productId: string, variantId: string | null, next: number) => void;
  getPlanQuantity: (planId: string) => number;
  setPlanQuantity: (planId: string, next: number) => void;
  getActiveVariant: (productId: string) => string | null;
  setActiveVariant: (productId: string, variantId: string) => void;
  onToggleStep: (step: number) => void;
  onNextStep: (currentStep: number) => void;
}

const STEP_ICONS: Record<number, React.ReactNode> = {
  1: <CameraIcon size={24} />,
  2: <ShieldIcon size={22} />,
  3: <SensorIcon size={24} />,
  4: <ProtectionIcon size={24} />,
};

export function Builder({
  categories,
  products,
  plans,
  openStep,
  selectedCountByStep,
  getQuantity,
  setQuantity,
  getPlanQuantity,
  setPlanQuantity,
  getActiveVariant,
  setActiveVariant,
  onToggleStep,
  onNextStep,
}: BuilderProps) {
  const totalSteps = categories.length;

  const renderStepContent = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return (
          <CamerasStep
            products={products}
            getQuantity={getQuantity}
            setQuantity={setQuantity}
            getActiveVariant={getActiveVariant}
            setActiveVariant={setActiveVariant}
          />
        );
      case 2:
        return (
          <PlanStep
            plans={plans}
            getPlanQuantity={getPlanQuantity}
            setPlanQuantity={setPlanQuantity}
          />
        );
      case 3:
        return (
          <SensorsStep
            products={products}
            getQuantity={getQuantity}
            setQuantity={setQuantity}
            getActiveVariant={getActiveVariant}
            setActiveVariant={setActiveVariant}
          />
        );
      case 4:
        return (
          <AccessoriesStep
            products={products}
            getQuantity={getQuantity}
            setQuantity={setQuantity}
            getActiveVariant={getActiveVariant}
            setActiveVariant={setActiveVariant}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-0.75 w-full">
      {categories.map((category) => {
        const step = category.step;
        const isOpen = openStep === step;

        return (
          <AccordionStep
            key={category.id}
            stepNumber={step}
            totalSteps={totalSteps}
            title={category.title}
            icon={STEP_ICONS[step]}
            isOpen={isOpen}
            selectedCount={selectedCountByStep[step] ?? 0}
            nextLabel={category.nextLabel}
            onToggle={() => onToggleStep(step)}
            onNext={() => onNextStep(step)}
          >
            {renderStepContent(step)}
          </AccordionStep>
        );
      })}
    </div>
  );
}
