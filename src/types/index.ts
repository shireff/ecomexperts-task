export interface ProductVariant {
  id: string;
  label: string;
  swatchImage: string;
  productImage: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  image: string;
  compareAtPrice: number | null;
  price: number;
  badge: string | null;
  variants: ProductVariant[];
  defaultVariantId: string | null;
  locked?: boolean;
  isFree?: boolean;
}

export interface Plan {
  id: string;
  name: string;
  compareAtPrice: number | null;
  price: number;
  priceSuffix: string;
}

export type CategoryId = 'cameras' | 'plan' | 'sensors' | 'accessories';

export interface Category {
  id: CategoryId;
  step: 1 | 2 | 3 | 4;
  title: string;
  nextLabel: string | null;
}

export interface ProductsData {
  categories: Category[];
  products: Product[];
  plans: Plan[];
}

export type QuantityMap = Record<string, number>;

export type ActiveVariantMap = Record<string, string>;

export interface ReviewLineItem {
  key: string;
  productId: string;
  variantId: string | null;
  name: string;
  displayName: string;
  thumbnailSrc: string;
  quantity: number;
  compareAtPrice: number | null;
  price: number;
  isFree: boolean;
  locked: boolean;
  category: CategoryId;
}
