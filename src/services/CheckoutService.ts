import { Product, CartItem, Checkout, PricingRules } from '../models';

export class CheckoutService implements Checkout {
  private readonly cart: Map<string, CartItem> = new Map();

  constructor(private readonly pricingRules: PricingRules) {}

  scan(product: Product): void {
    const existingItem = this.cart.get(product.sku);

    if (existingItem) {
      const updatedItem: CartItem = {
        product: existingItem.product,
        quantity: existingItem.quantity + 1
      };
      this.cart.set(product.sku, updatedItem);
    } else {
      const newItem: CartItem = {
        product,
        quantity: 1
      };
      this.cart.set(product.sku, newItem);
    }
  }

  total(): number {
    let total = 0;

    for (const cartItem of this.cart.values()) {
      const rule = this.pricingRules.getEffectiveRule(cartItem.product.sku, cartItem.product);
      total += rule.calculatePrice(cartItem);
    }

    return Math.round(total * 100) / 100; // Round to 2 decimal places
  }

  getCartSummary(): string {
    if (this.cart.size === 0) {
      return 'Cart is empty';
    }

    const items = Array.from(this.cart.values())
      .map(item => `${item.product.name} (${item.product.sku}): ${item.quantity} x $${item.product.price.toFixed(2)}`)
      .join('\n');

    return `Cart contents:\n${items}\n\nTotal: $${this.total().toFixed(2)}`;
  }

  getCartItems(): CartItem[] {
    return Array.from(this.cart.values());
  }

  clearCart(): void {
    this.cart.clear();
  }
}

