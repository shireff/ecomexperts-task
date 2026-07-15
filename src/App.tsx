import { useBuilderStore } from "./hooks/useBuilderStore";
import { Builder } from "./features/builder/Builder";
import { ReviewPanel } from "./features/review/ReviewPanel";
import { CheckoutModal } from "./features/review/CheckoutModal";
import productsData from "./data/products.json";
import type { ProductsData, ReviewLineItem } from "./types";

const data = productsData as ProductsData & {
  defaultState: {
    quantities: Record<string, number>;
    activeVariants: Record<string, string>;
  };
};

export default function App() {
  const store = useBuilderStore({
    products: data.products,
    plans: data.plans,
    defaultQuantities: data.defaultState.quantities,
    defaultActiveVariants: data.defaultState.activeVariants,
  });

  const handleReviewQuantityChange = (item: ReviewLineItem, next: number) => {
    if (item.category === "plan") {
      store.setPlanQuantity(item.productId, next);
    } else {
      store.setQuantity(item.productId, item.variantId, next);
    }
  };

  return (
    <>
      {store.checkoutDone && (
        <CheckoutModal onDismiss={store.dismissCheckout} />
      )}

      <div className="min-h-screen bg-surface overflow-x-hidden">
        <header className="lg:hidden px-4 pt-6 pb-2">
          <h1 className="type-page-heading">Let's get started!</h1>
        </header>

        <div className="flex flex-col lg:flex-row items-start gap-7.25 px-4 sm:px-8 lg:px-30.5 py-12.5 max-w-360 mx-auto w-full">
          <main className="flex-1 min-w-0 w-full">
            <Builder
              categories={data.categories}
              products={data.products}
              plans={data.plans}
              openStep={store.openStep}
              selectedCountByStep={store.selectedCountByStep}
              getQuantity={store.getQuantity}
              setQuantity={store.setQuantity}
              getPlanQuantity={store.getPlanQuantity}
              setPlanQuantity={store.setPlanQuantity}
              getActiveVariant={store.getActiveVariant}
              setActiveVariant={store.setActiveVariant}
              onToggleStep={store.toggleStep}
              onNextStep={store.goToNextStep}
            />
          </main>

          <aside className="w-full lg:w-99.75 lg:sticky lg:top-8 shrink-0">
            <ReviewPanel
              items={store.reviewItems}
              totals={store.totals}
              onQuantityChange={handleReviewQuantityChange}
              onCheckout={store.checkout}
              onSaveForLater={store.saveForLater}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
