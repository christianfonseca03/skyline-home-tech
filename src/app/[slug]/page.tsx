import { Metadata } from "next";
import products from "../../../products.json";
import Header from "../components/Header";
import { Categories } from "../types/categoriesType";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

interface CategoryProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryProps): Promise<Metadata> {
  const categories: Categories = products;
  const selectedCategory = categories[params.slug];
  
  if (!selectedCategory) {
    return {
      title: "Category Not Found - Skyline Home Tech",
    };
  }

  return {
    title: `${selectedCategory.category_name} Services - Skyline Home Tech`,
    description: `Professional ${selectedCategory.category_name.toLowerCase()} services. ${selectedCategory.description.join(" ")}`,
    openGraph: {
      title: `${selectedCategory.category_name} Services - Skyline Home Tech`,
      description: `Professional ${selectedCategory.category_name.toLowerCase()} services. ${selectedCategory.description.join(" ")}`,
      type: "website",
    },
  };
}

export default function CategoryPage({ params }: CategoryProps) {
  const categories: Categories = products;
  const selectedCategory = categories[params.slug];
  const formattedTitle = selectedCategory?.category_name
    ?.replace(/\//g, "/\u200B")
    ?.replace(/-/g, "-\u200B");

  const firstDescription = selectedCategory?.description?.[0] ?? "";

  const formatPrice = (price: number | string) => {
    if (price === 0) return "FREE";
    if (typeof price === "string") return price;
    return `$${Number(price).toFixed(2)}`;
  };

  if (!selectedCategory) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="relative min-h-screen overflow-hidden bg-homePageGray-100 pt-20 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />

        <section className="px-4 py-10 sm:px-6 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-7xl rounded-3xl border border-secondary/40 bg-[#08162a]/90 px-5 py-8 sm:px-8 lg:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="text-accent/90 text-xs uppercase tracking-[0.2em]">
                  Services
                </p>
                <h1 className="mt-4 max-w-[100vw] break-words whitespace-normal text-4xl font-semibold leading-tight sm:text-5xl">
                  {formattedTitle}
                </h1>
                <p className="mt-3 max-w-md text-secondary-content/85">
                  {firstDescription}
                </p>
                <div className="mt-5 h-1 w-28 rounded-full bg-gradient-to-r from-accent to-primary" />
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-[#0c2244] to-[#08162a] p-6 sm:p-8">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-accent/20" />
                <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full border border-accent/15" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_24%,rgba(61,146,255,0.14),transparent_48%)]" />
                <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-[#0b1d37]/90">
                  <div className="relative h-48 w-full sm:h-56 lg:h-auto lg:aspect-[16/10]">
                    <Image
                      src={`/assets/${selectedCategory.img}.svg`}
                      alt={`${selectedCategory.category_name} icon`}
                      fill
                      priority
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-10 sm:px-6 lg:px-12 lg:pb-14">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {selectedCategory.products.map((product) => (
              <Link
                key={product.id}
                href={`/${params.slug}/${product.name.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "")}`}
                className="group block h-full"
              >
                <div className="flex h-full flex-col rounded-2xl border border-secondary/40 bg-[#091a30]/90 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60">
                  <h3 className="min-h-[3rem] text-base font-medium leading-snug text-base-content">
                    {product.name}
                  </h3>

                  <div className="mt-5 space-y-3 border-t border-secondary/40 pt-4">
                    {product.consultation ? (
                      <div>
                        <p className="text-xs uppercase tracking-wide text-secondary-content/70">
                          Service Type
                        </p>
                        <p className="mt-1 text-2xl font-semibold leading-none text-accent">
                          Consultation
                        </p>
                      </div>
                    ) : (
                      <>
                        <div>
                          <p className="text-xs uppercase tracking-wide text-secondary-content/70">
                            Member
                          </p>
                          <p className="mt-1 text-3xl font-semibold leading-none text-accent">
                            {formatPrice(product.member_price)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wide text-secondary-content/70">
                            Non-Member
                          </p>
                          <p className="mt-1 text-2xl font-semibold leading-none text-base-content">
                            {formatPrice(product.non_member_price)}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0f6ea5] to-[#3d73ff] px-4 py-2.5 text-sm font-semibold text-white transition-opacity group-hover:opacity-90">
                    View Details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6 md:px-8 lg:px-12 lg:pb-16">
          <div className="mx-auto max-w-7xl rounded-2xl border border-secondary/40 bg-[#08182d]/90 px-6 py-8 text-center">
            <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-accent to-primary" />
            <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">Need Help Choosing?</h3>
            <p className="mt-2 text-sm text-secondary-content/80 sm:text-base">
              Our experts are here to help you find the perfect solution for your needs.
            </p>
            <Link
              href="/consultation"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0f6ea5] to-[#3d73ff] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              Schedule Free Consultation
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
