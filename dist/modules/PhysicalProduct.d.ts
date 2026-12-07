import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";
export declare class PhysicalProduct extends Product implements DiscountableProduct {
    weight: number;
    private bulkQuantity;
    private bulkDiscount;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    get formattedWeight(): string;
    applyDiscount(discount: number): number;
    getBulkPrice(quantity: number): number;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map