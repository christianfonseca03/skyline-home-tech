import { Product as ProductType } from "./productType";

export interface Category {
  category_name: string;
  img: string;
  description: string[];
  products: ProductType[];
}
