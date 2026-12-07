import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";
export declare class PhysicalProduct extends Product implements DiscountableProduct {
    weight: number;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    get formattedWeight(): string;
    applyDiscount(discount: number): number;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map