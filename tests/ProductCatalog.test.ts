import { ProductCatalog } from '../src/utils/ProductCatalog';

describe('ProductCatalog', () => {
  describe('getProduct', () => {
    it('should return Apple TV product', () => {
      const product = ProductCatalog.getProduct('atv');
      expect(product).toEqual({
        sku: 'atv',
        name: 'Apple TV',
        price: 109.50
      });
    });

    it('should return Super iPad product', () => {
      const product = ProductCatalog.getProduct('ipd');
      expect(product).toEqual({
        sku: 'ipd',
        name: 'Super iPad',
        price: 549.99
      });
    });

    it('should return MacBook Pro product', () => {
      const product = ProductCatalog.getProduct('mbp');
      expect(product).toEqual({
        sku: 'mbp',
        name: 'MacBook Pro',
        price: 1399.99
      });
    });

    it('should return VGA adapter product', () => {
      const product = ProductCatalog.getProduct('vga');
      expect(product).toEqual({
        sku: 'vga',
        name: 'VGA adapter',
        price: 30.00
      });
    });

    it('should return undefined for non-existent product', () => {
      const product = ProductCatalog.getProduct('nonexistent');
      expect(product).toBeUndefined();
    });
  });

  describe('getAllProducts', () => {
    it('should return all products', () => {
      const products = ProductCatalog.getAllProducts();
      expect(products).toHaveLength(4);
      expect(products).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ sku: 'atv' }),
          expect.objectContaining({ sku: 'ipd' }),
          expect.objectContaining({ sku: 'mbp' }),
          expect.objectContaining({ sku: 'vga' })
        ])
      );
    });
  });

  describe('getProductBySku', () => {
    it('should return product for valid sku', () => {
      const product = ProductCatalog.getProductBySku('atv');
      expect(product.sku).toBe('atv');
      expect(product.name).toBe('Apple TV');
    });

    it('should throw error for invalid sku', () => {
      expect(() => {
        ProductCatalog.getProductBySku('nonexistent');
      }).toThrow("Product with SKU 'nonexistent' not found");
    });
  });

  describe('getAvailableSkus', () => {
    it('should return all available skus', () => {
      const skus = ProductCatalog.getAvailableSkus();
      expect(skus).toHaveLength(4);
      expect(skus).toEqual(expect.arrayContaining(['atv', 'ipd', 'mbp', 'vga']));
    });
  });
});

