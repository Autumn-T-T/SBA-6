"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(data) {
        this.data = data;
    }
    displayDetails() {
        console.log(`
    Product: ${this.data.title}
    Description: ${this.data.description}
    Category: ${this.data.category}
    Price: $${this.data.price}
    Discount: ${this.data.discountPercentage}%
    `);
    }
    getPriceWithDiscount() {
        const discount = (this.data.price * this.data.discountPercentage) / 100;
        return this.data.price - discount;
    }
    getData() {
        return this.data;
    }
}
exports.Product = Product;
