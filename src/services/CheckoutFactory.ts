import { Checkout, CheckoutFactory, PricingRules } from '../models';
import { CheckoutService } from './CheckoutService';

export class ConcreteCheckoutFactory implements CheckoutFactory {
  createCheckout(pricingRules: PricingRules): Checkout {
    return new CheckoutService(pricingRules);
  }
}

