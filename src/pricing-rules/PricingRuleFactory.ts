import { Product, PricingRule, PricingRuleFactory } from '../models';
import { ThreeForTwoPricingRule } from './ThreeForTwoPricingRule';
import { BulkDiscountPricingRule } from './BulkDiscountPricingRule';

export class ConcretePricingRuleFactory implements PricingRuleFactory {
  createThreeForTwoRule(sku: string, product: Product): PricingRule {
    return new ThreeForTwoPricingRule(sku, product);
  }

  createBulkDiscountRule(
    sku: string,
    product: Product,
    threshold: number,
    discountedPrice: number
  ): PricingRule {
    return new BulkDiscountPricingRule(sku, product, threshold, discountedPrice);
  }
}

