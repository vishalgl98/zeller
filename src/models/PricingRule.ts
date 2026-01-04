import { CartItem, Product } from './Product';

export interface PricingRule {
  readonly sku: string;
  calculatePrice(cartItem: CartItem): number;
}

export interface PricingRules {
  readonly rules: Map<string, PricingRule>;
  getRuleForSku(sku: string): PricingRule | undefined;
  addRule(rule: PricingRule): void;
  getEffectiveRule(sku: string, product: Product): PricingRule;
}

export interface PricingRuleFactory {
  createThreeForTwoRule(sku: string, product: Product): PricingRule;
  createBulkDiscountRule(sku: string, product: Product, threshold: number, discountedPrice: number): PricingRule;
}
