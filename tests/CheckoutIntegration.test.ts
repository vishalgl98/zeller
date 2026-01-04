import { CheckoutService } from '../src/services/CheckoutService';
import { PricingRulesConfigurator } from '../src/utils/PricingRulesConfigurator';
import { ProductCatalog } from '../src/utils/ProductCatalog';

describe('Checkout Integration Tests', () => {
  let pricingRules: any;
  let checkout: CheckoutService;

  beforeEach(() => {
    pricingRules = PricingRulesConfigurator.createDefaultPricingRules();
    checkout = new CheckoutService(pricingRules);
  });

  describe('Example Scenario 1: atv, atv, atv, vga', () => {
    it('should calculate total as $249.00', () => {
      const appleTV = ProductCatalog.getProductBySku('atv');
      const vgaAdapter = ProductCatalog.getProductBySku('vga');

      checkout.scan(appleTV);
      checkout.scan(appleTV);
      checkout.scan(appleTV);
      checkout.scan(vgaAdapter);

      const total = checkout.total();
      expect(total).toBe(249.00);
    });
  });

  describe('Example Scenario 2: atv, ipd, ipd, atv, ipd, ipd, ipd', () => {
    it('should calculate total as $2718.95', () => {
      const appleTV = ProductCatalog.getProductBySku('atv');
      const superIPad = ProductCatalog.getProductBySku('ipd');

      checkout.scan(appleTV);
      checkout.scan(superIPad);
      checkout.scan(superIPad);
      checkout.scan(appleTV);
      checkout.scan(superIPad);
      checkout.scan(superIPad);
      checkout.scan(superIPad);

      const total = checkout.total();
      expect(total).toBe(2718.95);
    });
  });

  describe('Additional test scenarios', () => {
    it('should handle single items correctly', () => {
      const macBookPro = ProductCatalog.getProductBySku('mbp');
      checkout.scan(macBookPro);

      const total = checkout.total();
      expect(total).toBe(1399.99);
    });

    it('should handle multiple different items without discounts', () => {
      const macBookPro = ProductCatalog.getProductBySku('mbp');
      const vgaAdapter = ProductCatalog.getProductBySku('vga');

      checkout.scan(macBookPro);
      checkout.scan(vgaAdapter);
      checkout.scan(vgaAdapter);

      const total = checkout.total();
      expect(total).toBe(1459.99); // 1399.99 + 30.00 + 30.00
    });

    it('should handle bulk discount threshold correctly', () => {
      const superIPad = ProductCatalog.getProductBySku('ipd');

      // Add exactly 4 iPads - should NOT get discount
      for (let i = 0; i < 4; i++) {
        checkout.scan(superIPad);
      }

      const total = checkout.total();
      expect(total).toBe(2199.96); // 4 * 549.99
    });

    it('should handle bulk discount above threshold correctly', () => {
      const superIPad = ProductCatalog.getProductBySku('ipd');

      // Add 5 iPads - should get discount
      for (let i = 0; i < 5; i++) {
        checkout.scan(superIPad);
      }

      const total = checkout.total();
      expect(total).toBe(2499.95); // 5 * 499.99
    });
  });
});

