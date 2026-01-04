import { ThreeForTwoPricingRule } from '../src/pricing-rules/ThreeForTwoPricingRule';
import { Product, CartItem } from '../src/models';

describe('ThreeForTwoPricingRule', () => {
  const appleTV: Product = { sku: 'atv', name: 'Apple TV', price: 109.50 };
  let rule: ThreeForTwoPricingRule;

  beforeEach(() => {
    rule = new ThreeForTwoPricingRule('atv', appleTV);
  });

  describe('calculatePrice', () => {
    it('should return regular price for 1 item', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 1 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(109.50);
    });

    it('should return regular price for 2 items', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 2 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(219.00);
    });

    it('should apply 3 for 2 deal for 3 items', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 3 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(219.00); // Pay for 2 items
    });

    it('should apply 3 for 2 deal for 4 items (3 + 1)', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 4 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(328.50); // Pay for 3 items (2 + 1)
    });

    it('should apply 3 for 2 deal for 6 items', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 6 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(438.00); // Pay for 4 items
    });

    it('should apply 3 for 2 deal for 7 items (2 sets of 3 + 1)', () => {
      const cartItem: CartItem = { product: appleTV, quantity: 7 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(547.50); // Pay for 5 items (4 + 1)
    });
  });

  describe('sku property', () => {
    it('should return the correct sku', () => {
      expect(rule.sku).toBe('atv');
    });
  });
});

