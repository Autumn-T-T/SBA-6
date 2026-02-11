"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchProducts = fetchProducts;
const errorHandler_1 = require("../utils/errorHandler");
async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
            throw new errorHandler_1.AppError("Failed to fetch products from API");
        }
        const data = await response.json();
        return data.products;
    }
    catch (error) {
        throw error;
    }
}
