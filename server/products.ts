/**
 * Product definitions for the Real Estate AI Negotiation Ebook store.
 * These map to Stripe products and prices.
 */

export const PRODUCTS = {
  EBOOK: {
    name: "Real Estate AI Negotiation Over the Phone",
    description: "Master phone negotiation with AI-powered strategies for real estate professionals",
    priceInCents: 4999, // $49.99
    currency: "usd",
  },
  EBOOK_SUBSCRIPTION: {
    name: "Real Estate AI Negotiation - Monthly Subscription",
    description: "Monthly access to the ebook + exclusive updates and resources",
    priceInCents: 1999, // $19.99/month
    currency: "usd",
    interval: "month",
  },
} as const;

export type ProductKey = keyof typeof PRODUCTS;

export function getProductPrice(productKey: ProductKey): number {
  return PRODUCTS[productKey].priceInCents;
}

export function getProductName(productKey: ProductKey): string {
  return PRODUCTS[productKey].name;
}
