import { PricingRulesCollection } from '../src/pricing-rules/PricingRulesCollection';
import { DefaultPricingRule } from '../src/pricing-rules/DefaultPricingRule';
import { Product } from '../src/models';

describe('PricingRulesCollection', () => {
  const appleTV: Product = { sku: 'atv', name: 'Apple TV', price: 109.50 };
  const superIPad: Product = { sku: 'ipd', name: 'Super iPad', price: 549.99 };
  let collection: PricingRulesCollection;

  beforeEach(() => {
    collection = new PricingRulesCollection();
  });

  describe('constructor', () => {
    it('should initialize with empty rules map when no rules provided', () => {
      expect(collection.rules.size).toBe(0);
    });

    it('should initialize with provided rules map', () => {
      const rules = new Map([['atv', new DefaultPricingRule('atv', appleTV)]]);
      const collectionWithRules = new PricingRulesCollection(rules);
      expect(collectionWithRules.rules.size).toBe(1);
    });
  });

  describe('getRuleForSku', () => {
    it('should return undefined for non-existent sku', () => {
      const result = collection.getRuleForSku('nonexistent');
      expect(result).toBeUndefined();
    });

    it('should return the rule for existing sku', () => {
      const rule = new DefaultPricingRule('atv', appleTV);
      collection.addRule(rule);

      const result = collection.getRuleForSku('atv');
      expect(result).toBe(rule);
    });
  });

  describe('addRule', () => {
    it('should add a rule to the collection', () => {
      const rule = new DefaultPricingRule('atv', appleTV);
      collection.addRule(rule);

      expect(collection.rules.size).toBe(1);
      expect(collection.getRuleForSku('atv')).toBe(rule);
    });

    it('should overwrite existing rule for same sku', () => {
      const rule1 = new DefaultPricingRule('atv', appleTV);
      const rule2 = new DefaultPricingRule('atv', appleTV);

      collection.addRule(rule1);
      collection.addRule(rule2);

      expect(collection.rules.size).toBe(1);
      expect(collection.getRuleForSku('atv')).toBe(rule2);
    });
  });

  describe('getEffectiveRule', () => {
    it('should return existing rule when sku exists', () => {
      const rule = new DefaultPricingRule('atv', appleTV);
      collection.addRule(rule);

      const result = collection.getEffectiveRule('atv', appleTV);
      expect(result).toBe(rule);
    });

    it('should return default rule when sku does not exist', () => {
      const result = collection.getEffectiveRule('nonexistent', superIPad);
      expect(result).toBeInstanceOf(DefaultPricingRule);
      expect(result.sku).toBe('nonexistent');
    });
  });
});

