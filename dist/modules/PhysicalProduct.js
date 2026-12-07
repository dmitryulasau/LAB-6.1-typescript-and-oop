import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight;
    bulkQuantity = 10;
    bulkDiscount = 10;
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
    getBulkPrice(quantity) {
        let productPrice = this.price;
        if (quantity >= this.bulkQuantity) {
            productPrice = this.applyDiscount(this.bulkDiscount);
        }
        return productPrice * quantity;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map