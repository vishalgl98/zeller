import { DefaultPricingRule } from '../src/pricing-rules/DefaultPricingRule';
import { Product, CartItem } from '../src/models';

describe('DefaultPricingRule', () => {
  const vgaAdapter: Product = { sku: 'vga', name: 'VGA adapter', price: 30.00 };
  let rule: DefaultPricingRule;

  beforeEach(() => {
    rule = new DefaultPricingRule('vga', vgaAdapter);
  });

  describe('calculatePrice', () => {
    it('should return regular price for single item', () => {
      const cartItem: CartItem = { product: vgaAdapter, quantity: 1 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(30.00);
    });

    it('should return regular price for multiple items', () => {
      const cartItem: CartItem = { product: vgaAdapter, quantity: 3 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(90.00);
    });

    it('should return regular price for any quantity', () => {
      const cartItem: CartItem = { product: vgaAdapter, quantity: 10 };
      const result = rule.calculatePrice(cartItem);
      expect(result).toBe(300.00);
    });
  });

  describe('sku property', () => {
    it('should return the correct sku', () => {
      expect(rule.sku).toBe('vga');
    });
  });
});

