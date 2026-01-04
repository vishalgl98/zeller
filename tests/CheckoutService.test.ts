import { CheckoutService } from '../src/services/CheckoutService';
import { PricingRulesCollection, ThreeForTwoPricingRule, BulkDiscountPricingRule } from '../src/pricing-rules';
import { Product, PricingRules } from '../src/models';

describe('CheckoutService', () => {
  const appleTV: Product = { sku: 'atv', name: 'Apple TV', price: 109.50 };
  const superIPad: Product = { sku: 'ipd', name: 'Super iPad', price: 549.99 };
  const macBookPro: Product = { sku: 'mbp', name: 'MacBook Pro', price: 1399.99 };
  const vgaAdapter: Product = { sku: 'vga', name: 'VGA adapter', price: 30.00 };

  let pricingRules: PricingRules;
  let checkout: CheckoutService;

  beforeEach(() => {
    pricingRules = new PricingRulesCollection();
    checkout = new CheckoutService(pricingRules);
  });

  describe('constructor', () => {
    it('should initialize with provided pricing rules', () => {
      expect(checkout).toBeInstanceOf(CheckoutService);
    });
  });

  describe('scan', () => {
    it('should add first item to cart', () => {
      checkout.scan(appleTV);

      const cartItems = checkout.getCartItems();
      expect(cartItems).toHaveLength(1);
      expect(cartItems[0].product).toBe(appleTV);
      expect(cartItems[0].quantity).toBe(1);
    });

    it('should increment quantity for same item', () => {
      checkout.scan(appleTV);
      checkout.scan(appleTV);

      const cartItems = checkout.getCartItems();
      expect(cartItems).toHaveLength(1);
      expect(cartItems[0].quantity).toBe(2);
    });

    it('should add different items separately', () => {
      checkout.scan(appleTV);
      checkout.scan(superIPad);

      const cartItems = checkout.getCartItems();
      expect(cartItems).toHaveLength(2);

      const appleTVItem = cartItems.find(item => item.product.sku === 'atv');
      const ipadItem = cartItems.find(item => item.product.sku === 'ipd');

      expect(appleTVItem?.quantity).toBe(1);
      expect(ipadItem?.quantity).toBe(1);
    });
  });

  describe('total', () => {
    it('should return 0 for empty cart', () => {
      const result = checkout.total();
      expect(result).toBe(0);
    });

    it('should calculate total for single item', () => {
      checkout.scan(vgaAdapter);
      const result = checkout.total();
      expect(result).toBe(30.00);
    });

    it('should calculate total for multiple different items', () => {
      checkout.scan(appleTV);
      checkout.scan(superIPad);
      checkout.scan(vgaAdapter);

      const result = checkout.total();
      expect(result).toBe(689.49); // 109.50 + 549.99 + 30.00
    });

    it('should calculate total with quantity', () => {
      checkout.scan(vgaAdapter);
      checkout.scan(vgaAdapter);

      const result = checkout.total();
      expect(result).toBe(60.00);
    });

    it('should apply pricing rules correctly', () => {
      // Add 3 for 2 rule for Apple TV
      const threeForTwoRule = new ThreeForTwoPricingRule('atv', appleTV);
      pricingRules.addRule(threeForTwoRule);

      checkout.scan(appleTV);
      checkout.scan(appleTV);
      checkout.scan(appleTV); // Should pay for 2

      const result = checkout.total();
      expect(result).toBe(219.00);
    });

    it('should apply bulk discount correctly', () => {
      // Add bulk discount rule for Super iPad
      const bulkDiscountRule = new BulkDiscountPricingRule('ipd', superIPad, 4, 499.99);
      pricingRules.addRule(bulkDiscountRule);

      // Add 5 iPads - should get discount
      for (let i = 0; i < 5; i++) {
        checkout.scan(superIPad);
      }

      const result = checkout.total();
      expect(result).toBe(2499.95); // 5 * 499.99
    });
  });

  describe('getCartSummary', () => {
    it('should return empty cart message when no items', () => {
      const result = checkout.getCartSummary();
      expect(result).toBe('Cart is empty');
    });

    it('should return cart summary with items and total', () => {
      checkout.scan(appleTV);
      checkout.scan(vgaAdapter);

      const result = checkout.getCartSummary();
      expect(result).toContain('Cart contents:');
      expect(result).toContain('Apple TV (atv): 1 x $109.50');
      expect(result).toContain('VGA adapter (vga): 1 x $30.00');
      expect(result).toContain('Total: $139.50');
    });
  });

  describe('getCartItems', () => {
    it('should return empty array for empty cart', () => {
      const result = checkout.getCartItems();
      expect(result).toEqual([]);
    });

    it('should return cart items', () => {
      checkout.scan(appleTV);
      checkout.scan(vgaAdapter);

      const result = checkout.getCartItems();
      expect(result).toHaveLength(2);
      expect(result[0].product).toBe(appleTV);
      expect(result[1].product).toBe(vgaAdapter);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      checkout.scan(appleTV);
      checkout.scan(vgaAdapter);

      checkout.clearCart();

      expect(checkout.getCartItems()).toEqual([]);
      expect(checkout.total()).toBe(0);
    });
  });
});

