import { Product as ProductType } from "./productType";

export interface Category {
  category_name: string;
  description: string[];
  products: ProductType[];
}
