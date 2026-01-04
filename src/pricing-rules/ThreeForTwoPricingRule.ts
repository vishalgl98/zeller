import { CartItem } from '../models';
import { BasePricingRule } from './BasePricingRule';

export class ThreeForTwoPricingRule extends BasePricingRule {
  calculatePrice(cartItem: CartItem): number {
    const quantity = cartItem.quantity;
    const regularPrice = cartItem.product.price;

    // Calculate how many sets of 3 items we have
    const setsOfThree = Math.floor(quantity / 3);
    const remainingItems = quantity % 3;

    // For each set of 3, pay for 2
    const discountedPrice = setsOfThree * 2 * regularPrice;
    // Pay full price for remaining items
    const remainingPrice = remainingItems * regularPrice;

    return discountedPrice + remainingPrice;
  }
}

