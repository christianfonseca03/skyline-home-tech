import Link from "next/link";
import products from "../../../products.json";
import { Categories } from "../types/categoriesType";
import Header from "../components/Header";
import { ArrowLeft } from "lucide-react";
import { ArrowRight } from "lucide-react";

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
      <Link href={"/"} className="flex gap-1 mt-8 ml-2">
        <ArrowLeft />
        <span>Previous page</span>
      </Link>
      <main className="flex justify-between mt-14">
        <section className="flex flex-col ml-9">
          <h1 className="text-5xl mb-8">{selectedCategory.category_name}</h1>
          {selectedCategory.description.map((desc) => (
            <p className="text-xl mb-1">{desc}</p>
          ))}
          <span>
            Project in Doubt? Schedule a Consultation, We'll Deploy Advanced
            Tech for You!
          </span>
        </section>
        <div className="flex flex-col w-2/4 items-center">
          <h2 className="text-2xl mb-4">Our Services:</h2>
          {selectedCategory.products.map((product) => (
            <Link
              href={`/${props.params.slug}/${product.id}`}
              key={product.id}
              className="flex gap-1 mt-2"
            >
              <span className="hover:underline-offset-8"> {product.name}</span>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
