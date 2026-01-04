import { PricingRules, PricingRuleFactory } from '../models';
import { PricingRulesCollection, ConcretePricingRuleFactory } from '../pricing-rules';
import { ProductCatalog } from './ProductCatalog';

export class PricingRulesConfigurator {
  static createDefaultPricingRules(): PricingRules {
    const pricingRules = new PricingRulesCollection();
    const factory = new ConcretePricingRuleFactory();

    // Add 3 for 2 deal on Apple TVs
    const appleTV = ProductCatalog.getProductBySku('atv');
    const threeForTwoRule = factory.createThreeForTwoRule('atv', appleTV);
    pricingRules.addRule(threeForTwoRule);

    // Add bulk discount on Super iPad (more than 4 items = $499.99 each)
    const superIPad = ProductCatalog.getProductBySku('ipd');
    const bulkDiscountRule = factory.createBulkDiscountRule('ipd', superIPad, 4, 499.99);
    pricingRules.addRule(bulkDiscountRule);

    return pricingRules;
  }
}

