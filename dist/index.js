"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const apiService_1 = require("./services/apiService");
const discountCalculator_1 = require("./utils/discountCalculator");
const taxCalculator_1 = require("./utils/taxCalculator");
const errorHandler_1 = require("./utils/errorHandler");
async function main() {
    try {
        const productsData = await (0, apiService_1.fetchProducts)();
        for (const item of productsData.slice(0, 5)) {
            const product = new Product_1.Product(item);
            product.displayDetails();
            const discountedPrice = product.getPriceWithDiscount();
            const discountAmount = (0, discountCalculator_1.calculateDiscount)(item.price, item.discountPercentage);
            const taxAmount = (0, taxCalculator_1.calculateTax)(discountedPrice, item.category);
            console.log(`Discount Amount: $${discountAmount.toFixed(2)}`);
            console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
            console.log(`Final Price: $${(discountedPrice + taxAmount).toFixed(2)}`);
            console.log("-----------------------------------");
        }
    }
    catch (error) {
        (0, errorHandler_1.handleError)(error);
    }
}
main();
