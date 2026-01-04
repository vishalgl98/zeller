import { Product, PricingRule, PricingRules } from '../models';
import { DefaultPricingRule } from './DefaultPricingRule';

export class PricingRulesCollection implements PricingRules {
  constructor(public readonly rules: Map<string, PricingRule> = new Map()) {}

  getRuleForSku(sku: string): PricingRule | undefined {
    return this.rules.get(sku);
  }

  addRule(rule: PricingRule): void {
    this.rules.set(rule.sku, rule);
  }

  getEffectiveRule(sku: string, product: Product): PricingRule {
    return this.getRuleForSku(sku) ?? new DefaultPricingRule(sku, product);
  }
}

