"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import services from "../../../products.json";
import { CiSearch } from "react-icons/ci";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const router = useRouter();

  const handleSelect = (product: any, categorySlug: string) => {
    const slug = product.name.trim().replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "");
    router.push(`/${categorySlug}/${slug}`);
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
      <div className="relative w-8/12">
      <CiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white w-4 h-4" />
        <input
          type="search"
          placeholder="Find the service you need..."
          className="w-full pl-10 pr-4 py-2 text-sm rounded-full border border-white bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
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
