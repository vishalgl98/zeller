import { CartItem, Product, PricingRule } from '../models';

export abstract class BasePricingRule implements PricingRule {
  constructor(
    public readonly sku: string,
    protected readonly product: Product
  ) {}

  abstract calculatePrice(cartItem: CartItem): number;

  protected getRegularPrice(cartItem: CartItem): number {
    return cartItem.product.price * cartItem.quantity;
  }
}

