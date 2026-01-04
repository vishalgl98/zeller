import { BulkDiscountPricingRule } from '../src/pricing-rules/BulkDiscountPricingRule';
import { Product, CartItem } from '../src/models';

describe('BulkDiscountPricingRule', () => {
  const superIPad: Product = { sku: 'ipd', name: 'Super iPad', price: 549.99 };
  let rule: BulkDiscountPricingRule;

  beforeEach(() => {
    rule = new BulkDiscountPricingRule('ipd', superIPad, 4, 499.99);
  });

  describe('calculatePrice', () => {
    it('should return regular price for quantity below threshold', () => {
      const cartItem: CartItem = { product: superIPad, quantity: 1 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(549.99);
    });

    it('should return regular price for quantity equal to threshold', () => {
      const cartItem: CartItem = { product: superIPad, quantity: 4 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(2199.96); // 4 * 549.99
    });

    it('should apply discount for quantity above threshold', () => {
      const cartItem: CartItem = { product: superIPad, quantity: 5 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(2499.95); // 5 * 499.99
    });

    it('should apply discount for larger quantities', () => {
      const cartItem: CartItem = { product: superIPad, quantity: 10 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(4999.90); // 10 * 499.99
    });
  });

  describe('sku property', () => {
    it('should return the correct sku', () => {
      expect(rule.sku).toBe('ipd');
    });
  });
});

