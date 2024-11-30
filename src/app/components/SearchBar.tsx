"use client";

import { useState } from "react";
import services from "../../../products.json";
import { Categories } from "../types/categoriesType";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const categories: Categories = services;

  const filteredProducts = Object.values(categories)
    .flatMap((category) => category.products)
    .filter((product) =>
      product.name.toLowerCase().includes(input.toLowerCase())
    );

  return (
    <div className="h-10 w-full pt-1 lg:pt-8 flex justify-center lg:block mb-12 lg:mb-0">
      <div className="relative w-3/5">
        <input
          type="search"
          placeholder="Search products"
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
                onClick={() => alert(`selected: ${product.name}`)} // Substitua com redirecionamento, se necessário
              >
                {product.name}
              </li>
            ))}
          </ul>
        )}
        {input && filteredProducts.length === 0 && (
          <p className="mt-2 text-sm text-gray-500">No products found.</p>
        )}
      </div>
    </div>
  );
}
