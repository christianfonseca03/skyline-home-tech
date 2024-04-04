import products from "../../products.json";

interface Product {
  id: number;
  name: string;
  non_member_price: number | string;
  member_price: number | string;
  notes?: string;
}

interface Products {
  [category: string]: Product[];
}

export default function Home() {
  const typedProducts: Products = products;
  return (
    <main className="flex min-h-screen items-center p-24">
      {Object.keys(typedProducts).map((category: string) => (
        <div key={category}>
          <h1>{category}</h1>
          <div>
            {typedProducts[category].map((product: Product) => (
              <h2 key={product.id}>{product.name}</h2>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}
