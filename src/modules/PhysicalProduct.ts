import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";

export class PhysicalProduct extends Product implements DiscountableProduct {
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

  getPriceWithTax(): number {
    return this.price + this.price * 0.1;
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  applyDiscount(discount: number): number {
    return this.price - this.price * (discount / 100);
  }
}
