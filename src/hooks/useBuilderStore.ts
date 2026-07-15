import { useState, useCallback, useMemo } from "react";
import type {
  QuantityMap,
  ActiveVariantMap,
  ReviewLineItem,
  CategoryId,
} from "../types";
import type { Product, Plan } from "../types";
import { qtyKey, readStorage, writeStorage } from "../utils";
import { STORAGE_KEY } from "../constants";

interface PersistedState {
  quantities: QuantityMap;
  activeVariants: ActiveVariantMap;
  openStep: number;
}

interface UseBuilderStoreOptions {
  products: Product[];
  plans: Plan[];
  defaultQuantities: QuantityMap;
  defaultActiveVariants: ActiveVariantMap;
}

export function useBuilderStore({
  products,
  plans,
  defaultQuantities,
  defaultActiveVariants,
}: UseBuilderStoreOptions) {
  const [openStep, setOpenStep] = useState<number>(() => {
    const p = readStorage<PersistedState>(STORAGE_KEY);
    return p?.openStep ?? 1;
  });
  const [quantities, setQuantities] = useState<QuantityMap>(() => {
    const p = readStorage<PersistedState>(STORAGE_KEY);
    return p?.quantities ?? defaultQuantities;
  });
  const [activeVariants, setActiveVariants] = useState<ActiveVariantMap>(() => {
    const p = readStorage<PersistedState>(STORAGE_KEY);
    return p?.activeVariants ?? defaultActiveVariants;
  });
  const [checkoutDone, setCheckoutDone] = useState(false);

  const getQuantity = useCallback(
    (productId: string, variantId: string | null): number => {
      const key = qtyKey(productId, variantId);
      return quantities[key] ?? 0;
    },
    [quantities],
  );

  const setQuantity = useCallback(
    (productId: string, variantId: string | null, next: number) => {
      const key = qtyKey(productId, variantId);
      setQuantities((prev) => {
        const updated = { ...prev };
        if (next <= 0) {
          delete updated[key];
        } else {
          updated[key] = next;
        }
        return updated;
      });
    },
    [],
  );

  const getPlanQuantity = useCallback(
    (planId: string): number => quantities[`plan__${planId}`] ?? 0,
    [quantities],
  );

  const setPlanQuantity = useCallback((planId: string, next: number) => {
    setQuantities((prev) => {
      const updated = { ...prev };
      if (next <= 0) {
        delete updated[`plan__${planId}`];
      } else {
        updated[`plan__${planId}`] = next;
      }
      return updated;
    });
  }, []);

  const getActiveVariant = useCallback(
    (productId: string): string | null => activeVariants[productId] ?? null,
    [activeVariants],
  );

  const setActiveVariant = useCallback(
    (productId: string, variantId: string) => {
      setActiveVariants((prev) => ({ ...prev, [productId]: variantId }));
    },
    [],
  );

  const toggleStep = useCallback((step: number) => {
    setOpenStep((prev) => (prev === step ? 0 : step));
  }, []);

  const goToNextStep = useCallback((currentStep: number) => {
    setOpenStep(Math.min(currentStep + 1, 4));
  }, []);

  const selectedCountByStep = useMemo((): Record<number, number> => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };

    for (const product of products) {
      const stepMap: Record<CategoryId, number> = {
        cameras: 1,
        plan: 2,
        sensors: 3,
        accessories: 4,
      };
      const step = stepMap[product.category];
      const hasAnyQty =
        product.variants.length > 0
          ? product.variants.some(
              (v) => (quantities[qtyKey(product.id, v.id)] ?? 0) > 0,
            )
          : (quantities[qtyKey(product.id, null)] ?? 0) > 0;

      if (hasAnyQty) counts[step] = (counts[step] ?? 0) + 1;
    }

    for (const plan of plans) {
      if ((quantities[`plan__${plan.id}`] ?? 0) > 0) {
        counts[2] = (counts[2] ?? 0) + 1;
      }
    }

    return counts;
  }, [products, plans, quantities]);

  const reviewItems = useMemo((): ReviewLineItem[] => {
    const items: ReviewLineItem[] = [];

    for (const product of products) {
      if (product.variants.length > 0) {
        for (const variant of product.variants) {
          const key = qtyKey(product.id, variant.id);
          const qty = quantities[key] ?? 0;
          if (qty > 0) {
            items.push({
              key,
              productId: product.id,
              variantId: variant.id,
              name: product.name,
              displayName: `${product.name} (${variant.label})`,
              thumbnailSrc: variant.productImage,
              quantity: qty,
              compareAtPrice: product.compareAtPrice,
              price: product.price,
              isFree: product.isFree ?? false,
              locked: product.locked ?? false,
              category: product.category,
            });
          }
        }
      } else {
        const key = qtyKey(product.id, null);
        const qty = quantities[key] ?? 0;
        if (qty > 0) {
          items.push({
            key,
            productId: product.id,
            variantId: null,
            name: product.name,
            displayName: product.name,
            thumbnailSrc: product.image,
            quantity: qty,
            compareAtPrice: product.compareAtPrice,
            price: product.price,
            isFree: product.isFree ?? false,
            locked: product.locked ?? false,
            category: product.category,
          });
        }
      }
    }

    for (const plan of plans) {
      const qty = quantities[`plan__${plan.id}`] ?? 0;
      if (qty > 0) {
        items.push({
          key: `plan__${plan.id}`,
          productId: plan.id,
          variantId: null,
          name: plan.name,
          displayName: plan.name,
          thumbnailSrc: "",
          quantity: qty,
          compareAtPrice: plan.compareAtPrice,
          price: plan.price,
          isFree: false,
          locked: false,
          category: "plan",
        });
      }
    }

    return items;
  }, [products, plans, quantities]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let compareSubtotal = 0;

    for (const item of reviewItems) {
      if (item.isFree) continue;
      if (item.category === "plan") {
        subtotal += item.price * item.quantity;
        compareSubtotal += (item.compareAtPrice ?? item.price) * item.quantity;
      } else {
        subtotal += item.price * item.quantity;
        compareSubtotal += (item.compareAtPrice ?? item.price) * item.quantity;
      }
    }

    const total = subtotal;
    const compareTotal = compareSubtotal;
    const savings = compareTotal - total;

    return { total, compareTotal, savings };
  }, [reviewItems]);

  const saveForLater = useCallback(() => {
    writeStorage<PersistedState>(STORAGE_KEY, {
      quantities,
      activeVariants,
      openStep,
    });
  }, [quantities, activeVariants, openStep]);

  const checkout = useCallback(() => {
    setCheckoutDone(true);
  }, []);

  const dismissCheckout = useCallback(() => {
    setCheckoutDone(false);
  }, []);

  return {
    openStep,
    quantities,
    activeVariants,
    checkoutDone,
    getQuantity,
    setQuantity,
    getPlanQuantity,
    setPlanQuantity,
    getActiveVariant,
    setActiveVariant,
    toggleStep,
    goToNextStep,
    selectedCountByStep,
    reviewItems,
    totals,
    saveForLater,
    checkout,
    dismissCheckout,
  };
}
