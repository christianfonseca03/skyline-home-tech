import { Categories } from "@/app/types/categoriesType";
import products from "../../../../products.json";
import Header from "@/app/components/Header";

interface ProductProps {
  params: {
    slug: string;
    id: string;
  };
}

export default function ProductPage(props: ProductProps) {
  const categories: Categories = products;
  const selectedCategory = categories[props.params.slug];
  const selectedProduct = selectedCategory.products.find(
    (product) => product.id.toString() === props.params.id
  );

  return (
    <>
      <Header />
      <main className="flex">
        <div>
          <h1>{selectedProduct?.name}</h1>
          <p>{selectedProduct?.non_member_price}</p>
          <p>{selectedProduct?.member_price}</p>
          <p>{selectedProduct?.notes}</p>
        </div>
        <li>{selectedProduct?.description}</li>
      </main>
    </>
  );
}
