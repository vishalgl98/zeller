import { Product } from '../models';

export class ProductCatalog {
  private static readonly products: Map<string, Product> = new Map([
    ['ipd', { sku: 'ipd', name: 'Super iPad', price: 549.99 }],
    ['mbp', { sku: 'mbp', name: 'MacBook Pro', price: 1399.99 }],
    ['atv', { sku: 'atv', name: 'Apple TV', price: 109.50 }],
    ['vga', { sku: 'vga', name: 'VGA adapter', price: 30.00 }]
  ]);

  static getProduct(sku: string): Product | undefined {
    return this.products.get(sku);
  }

  static getAllProducts(): Product[] {
    return Array.from(this.products.values());
  }

  static getProductBySku(sku: string): Product {
    const product = this.getProduct(sku);
    if (!product) {
      throw new Error(`Product with SKU '${sku}' not found`);
    }
    return product;
  }

  static getAvailableSkus(): string[] {
    return Array.from(this.products.keys());
  }
}

