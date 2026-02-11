import { AppError } from "../utils/errorHandler";

export async function fetchProducts(): Promise<any[]> {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
      throw new AppError("Failed to fetch products from API");
    }

    const data = await response.json();
    return data.products;
  } catch (error) {
    throw error;
  }
}
