export const PLANS = {
  STARTER: { name: "Starter", price: 150, monthly: 29 },
  PROFESSIONAL: { name: "Professional", price: 200, monthly: 39 },
  PREMIUM: { name: "Premium", price: 350, monthly: 59 },
  CUSTOM: { name: "Custom", price: 800, monthly: 89 },
} as const;

export type PlanKey = keyof typeof PLANS;

// The painters' web is sold for less than the rest of the Starter plan.
export const PAINTERS_PRICE = 130;

// Manual grouping: toLocaleString("es-ES") skips the separator on 4-digit numbers.
export function euros(amount: number) {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}€`;
}
