"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import services from "../../../products.json";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const router = useRouter();

  const handleSelect = (product: any, categorySlug: string) => {
    router.push(`/${categorySlug}#product-${product.id}`);
    console.log(product.id, "o id ta aqui")
  };

  const filteredProducts = Object.entries(services)
    .flatMap(([slug, category]) =>
      category.products.map((product) => ({ ...product, categorySlug: slug }))
    )
    .filter((product) =>
      product.name.toLowerCase().includes(input.toLowerCase())
    );

  return (
    <div className="h-10 w-full pt-1 lg:pt-8 flex justify-center lg:block mb-12 lg:mb-0">
      <div className="relative w-3/5">
        <input
          type="search"
          placeholder="Search service"
          className="w-full rounded p-1 pl-2 border-2 border-accent bg-bgBlue-300"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {input && filteredProducts.length > 0 && (
          <ul className="absolute z-10 w-full mt-1 bg-bgBlue-300 order border-accent rounded shadow-lg max-h-60 overflow-auto">
            {filteredProducts.map((product) => (
              <li
                key={product.id}
                className="px-4 py-2 cursor-pointer hover:bg-bgBlue-200"
                onClick={() => handleSelect(product, product.categorySlug)}
              >
                {product.name}
              </li>
            ))}
          </ul>
        )}
        {input && filteredProducts.length === 0 && (
          <p className="mt-2 text-sm text-gray-500">No service found.</p>
        )}
      </div>
    </div>
  );
}
