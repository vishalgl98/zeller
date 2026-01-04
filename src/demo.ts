import { CheckoutService } from './services/CheckoutService';
import { PricingRulesConfigurator } from './utils/PricingRulesConfigurator';
import { ProductCatalog } from './utils/ProductCatalog';

function runDemo() {
  console.log('=== Zeller Computer Store Checkout System Demo ===\n');

  // Create pricing rules and checkout instance
  const pricingRules = PricingRulesConfigurator.createDefaultPricingRules();
  const checkout = new CheckoutService(pricingRules);

  console.log('Available Products:');
  const products = ProductCatalog.getAllProducts();
  products.forEach(product => {
    console.log(`- ${product.sku}: ${product.name} - $${product.price.toFixed(2)}`);
  });

  console.log('\nActive Pricing Rules:');
  console.log('- Apple TV (atv): 3 for 2 deal');
  console.log('- Super iPad (ipd): Bulk discount of $499.99 each when buying more than 4');

  console.log('\n=== Example Scenario 1: atv, atv, atv, vga ===');
  checkout.clearCart();

  const appleTV = ProductCatalog.getProductBySku('atv');
  const vgaAdapter = ProductCatalog.getProductBySku('vga');

  checkout.scan(appleTV);
  checkout.scan(appleTV);
  checkout.scan(appleTV);
  checkout.scan(vgaAdapter);

  console.log('Items scanned: atv, atv, atv, vga');
  console.log(checkout.getCartSummary());
  console.log('Expected: $249.00\n');

  console.log('=== Example Scenario 2: atv, ipd, ipd, atv, ipd, ipd, ipd ===');
  checkout.clearCart();

  const superIPad = ProductCatalog.getProductBySku('ipd');

  checkout.scan(appleTV);
  checkout.scan(superIPad);
  checkout.scan(superIPad);
  checkout.scan(appleTV);
  checkout.scan(superIPad);
  checkout.scan(superIPad);
  checkout.scan(superIPad);

  console.log('Items scanned: atv, ipd, ipd, atv, ipd, ipd, ipd');
  console.log(checkout.getCartSummary());
  console.log('Expected: $2718.95\n');

  console.log('=== Additional Test: Single MacBook Pro ===');
  checkout.clearCart();

  const macBookPro = ProductCatalog.getProductBySku('mbp');
  checkout.scan(macBookPro);

  console.log('Items scanned: mbp');
  console.log(checkout.getCartSummary());
  console.log('Expected: $1399.99\n');

  console.log('=== Additional Test: Bulk iPad Discount (5 items) ===');
  checkout.clearCart();

  for (let i = 0; i < 5; i++) {
    checkout.scan(superIPad);
  }

  console.log('Items scanned: ipd, ipd, ipd, ipd, ipd');
  console.log(checkout.getCartSummary());
  console.log('Expected: $2499.95 (bulk discount applied)\n');

  console.log('=== Additional Test: Apple TV 3 for 2 (6 items) ===');
  checkout.clearCart();

  for (let i = 0; i < 6; i++) {
    checkout.scan(appleTV);
  }

  console.log('Items scanned: atv x 6');
  console.log(checkout.getCartSummary());
  console.log('Expected: $438.00 (pay for 4 items)\n');

  console.log('Demo completed successfully!');
}

// Run the demo if this file is executed directly
if (require.main === module) {
  runDemo();
}

export { runDemo };

