import { PhysicalProduct } from "./modules/PhysicalProduct.js";
import { DigitalProduct } from "./modules/DigitalProduct.js";
import { Product } from "./modules/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { sortByName, sortByPrice } from "./modules/sortByName.js";
const productPhysical = new PhysicalProduct("WILS100", "Tennis Racket", 299, 0.3);
const productDigital = new DigitalProduct("VIR01", "Avira Antivirus", 9.99, 50);
const productPhysical2 = new PhysicalProduct("B001", "Soccer Ball", 99, 0.3);
const productDigital2 = new DigitalProduct("N01", "NOD32", 29.99, 50);
let products = [productPhysical, productDigital, productPhysical2, productDigital2];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Price with tax: $${calculateTax(product)}`);
    console.log("----------");
}
// Challenge
console.log("-------- Challenge 1 --------");
console.log(`Product with a discount: $${productPhysical.applyDiscount(20)}`);
console.log("-------- Challenge 2 --------");
console.log("Sort By Name:");
console.log(sortByName(products));
console.log("----------");
console.log("Sort By Price:");
console.log(sortByPrice(products));
console.log("-------- Challenge 3 --------");
const productBulk = new PhysicalProduct("TB001", "Tennis Ball", 3, 0.1);
let quantity = 100;
console.log(`Price befor Bulk Discount: $${productBulk.getPriceWithTax() * quantity}`);
console.log(`Bulk Price after Discount $${productBulk.getBulkPrice(quantity)}`);
//# sourceMappingURL=main.js.map