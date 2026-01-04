import { CartItem, Product } from '../models';
import { BasePricingRule } from './BasePricingRule';

export class BulkDiscountPricingRule extends BasePricingRule {
  constructor(
    sku: string,
    product: Product,
    private readonly threshold: number,
    private readonly discountedPrice: number
  ) {
    super(sku, product);
  }

  calculatePrice(cartItem: CartItem): number {
    const quantity = cartItem.quantity;

    if (quantity > this.threshold) {
      return quantity * this.discountedPrice;
    }

    return this.getRegularPrice(cartItem);
  }
}
