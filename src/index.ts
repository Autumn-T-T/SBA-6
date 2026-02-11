import { Product } from "./models/Product";
import { fetchProducts } from "./services/apiService";
import { calculateDiscount } from "./utils/discountCalculator";
import { calculateTax } from "./utils/taxCalculator";
import { handleError } from "./utils/errorHandler";

async function main() {
  try {
    const productsData = await fetchProducts();

    for (const item of productsData.slice(0, 5)) {
      const product = new Product(item);

      product.displayDetails();

      const discountedPrice = product.getPriceWithDiscount();
      const discountAmount = calculateDiscount(item.price, item.discountPercentage);
      const taxAmount = calculateTax(discountedPrice, item.category);

      console.log(`Discount Amount: $${discountAmount.toFixed(2)}`);
      console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
      console.log(`Final Price: $${(discountedPrice + taxAmount).toFixed(2)}`);
      console.log("-----------------------------------");
    }

  } catch (error) {
    handleError(error);
  }
}

main();
