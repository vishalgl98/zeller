import { CartItem } from '../models';
import { BasePricingRule } from './BasePricingRule';

export class DefaultPricingRule extends BasePricingRule {
  calculatePrice(cartItem: CartItem): number {
    return this.getRegularPrice(cartItem);
  }
}

