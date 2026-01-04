import { Product } from './Product';
import { PricingRules } from './PricingRule';

export interface Checkout {
  scan(product: Product): void;
  total(): number;
  getCartSummary(): string;
}

export interface CheckoutFactory {
  createCheckout(pricingRules: PricingRules): Checkout;
}

