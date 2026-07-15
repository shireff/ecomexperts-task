export const STORAGE_KEY = "wyze-bundle-builder-v1";

export const SHIPPING = {
  label: "Fast Shipping",
  compareAtPrice: 5.99,
  price: 0,
  isFree: true,
} as const;

export const FINANCING_LABEL = "as low as $19.19/mo";

export const SAVINGS_TEMPLATE = (amount: string) =>
  `Congrats! You're saving ${amount} on your security bundle!`;
