export interface ProductData {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  category: string;
}

export class Product {
  constructor(private data: ProductData) {}

  displayDetails(): void {
    console.log(`
    Product: ${this.data.title}
    Description: ${this.data.description}
    Category: ${this.data.category}
    Price: $${this.data.price}
    Discount: ${this.data.discountPercentage}%
    `);
  }

  getPriceWithDiscount(): number {
    const discount = (this.data.price * this.data.discountPercentage) / 100;
    return this.data.price - discount;
  }

  getData(): ProductData {
    return this.data;
  }
}
