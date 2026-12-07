import { Product } from "../modules/Product.js";

export function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}
