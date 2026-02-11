"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
var Product = /** @class */ (function () {
    function Product(data) {
        this.data = data;
    }
    Product.prototype.displayDetails = function () {
        console.log("\n    Product: ".concat(this.data.title, "\n    Description: ").concat(this.data.description, "\n    Category: ").concat(this.data.category, "\n    Price: $").concat(this.data.price, "\n    Discount: ").concat(this.data.discountPercentage, "%\n    "));
    };
    Product.prototype.getPriceWithDiscount = function () {
        var discount = (this.data.price * this.data.discountPercentage) / 100;
        return this.data.price - discount;
    };
    Product.prototype.getData = function () {
        return this.data;
    };
    return Product;
}());
exports.Product = Product;
