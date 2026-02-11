"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTax = calculateTax;
function calculateTax(price, category) {
    const standardTax = 0.0475;
    const groceryTax = 0.03;
    const taxRate = category.toLowerCase() === "groceries"
        ? groceryTax
        : standardTax;
    return price * taxRate;
}
