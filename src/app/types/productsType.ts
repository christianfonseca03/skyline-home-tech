import { Product as ProductType } from "./productType";

export interface Products {
  [category: string]: ProductType[];
}
