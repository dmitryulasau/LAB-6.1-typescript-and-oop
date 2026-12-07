import { PhysicalProduct } from "./modules/PhysicalProduct.js";
import { DigitalProduct } from "./modules/DigitalProduct.js";
import { Product } from "./modules/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
const productPhysical = new PhysicalProduct("WILS100", "Tennis Racket", 299, 0.3);
const productDigital = new DigitalProduct("VIR01", "Avira Antivirus", 29.99, 50);
let products = [productPhysical, productDigital];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Price with tax: $${calculateTax(product)}`);
    console.log("----------");
}
// Challenge
console.log("-------- Challenge --------");
console.log(`Product with a discount: $${productPhysical.applyDiscount(20)}`);
//# sourceMappingURL=main.js.map