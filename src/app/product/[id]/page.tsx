import products from "../../../../products.json";
import { Product as ProductType } from "../../types/productType";
import { Products as ProductsTypes } from "../../types/productsType";

export default function ProductPage({ params }: { params: { id: number } }) {
  const typedProducts: ProductsTypes = products;
  let selectedProduct: ProductType | undefined;

  Object.keys(typedProducts).map((category: string) => {
    typedProducts[category].map((product: ProductType) => {
      if (product.id == params.id) {
        selectedProduct = product;
      }
    });
  });

  return (
    <main>
      <p>{selectedProduct?.name}</p>
      <p>{selectedProduct?.non_member_price}</p>
      <p>{selectedProduct?.member_price}</p>
      <p>{selectedProduct?.notes}</p>
      <p>{selectedProduct?.description}</p>
    </main>
  );
}
