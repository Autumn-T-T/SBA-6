"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTax = calculateTax;
function calculateTax(price, category) {
    var standardTax = 0.0475;
    var groceryTax = 0.03;
    var taxRate = category.toLowerCase() === "groceries"
        ? groceryTax
        : standardTax;
    return price * taxRate;
}
