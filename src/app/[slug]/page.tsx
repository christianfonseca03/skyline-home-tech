import Link from "next/link";
import products from "../../../products.json";
import { Categories } from "../types/categoriesType";
import Header from "../components/Header";

interface CategoryProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage(props: CategoryProps) {
  const categories: Categories = products;
  const selectedCategory = categories[props.params.slug];

  return (
    <>
      <Header />
      <main>
        <h1>{selectedCategory.category_name}</h1>
        {selectedCategory.products.map((product) => (
          <Link href={`/${props.params.slug}/${product.id}`} key={product.id}>
            {product.name}
          </Link>
        ))}
      </main>
    </>
  );
}
