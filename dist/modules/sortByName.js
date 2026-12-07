import { Product } from "./Product.js";
export function sortByName(products) {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
}
export function sortByPrice(products) {
    return [...products].sort((a, b) => a.price - b.price);
}
//# sourceMappingURL=sortByName.js.map