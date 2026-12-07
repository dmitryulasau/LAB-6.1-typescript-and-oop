import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price + this.price * 0.1;
    }
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    applyDiscount(discount) {
        return this.price - this.price * (discount / 100);
    }
}
//# sourceMappingURL=PhysicalProduct.js.map