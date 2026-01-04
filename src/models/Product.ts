export interface Product {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
}

export interface CartItem {
  readonly product: Product;
  readonly quantity: number;
}

export interface Cart {
  readonly items: Map<string, CartItem>;
  readonly totalItems: number;
}

