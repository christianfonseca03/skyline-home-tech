"use client";

import products from "../../../../products.json";
import Header from "../../components/Header";
import { Categories } from "../../types/categoriesType";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCart } from "../../components/utils/useCart";
import { useDatabaseUser } from "../../components/utils/useDatabaseUser";
import { useState } from "react";
import { ArrowRight, CalendarCheck2, ShoppingCart } from "lucide-react";

interface ProductProps {
  params: {
    slug: string;
    productSlug: string;
  };
}

function slugify(name: string) {
  return name
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "");
}

export default function ProductPage({ params }: ProductProps) {
  const categories: Categories = products;
  const selectedCategory = categories[params.slug];
  const product = selectedCategory?.products.find(
    (p) => slugify(p.name) === params.productSlug
  );
  const { addCartItem } = useCart();
  const { databaseUser } = useDatabaseUser();
  const [isAdding, setIsAdding] = useState(false);

  if (!selectedCategory || !product) {
    notFound();
  }

  const handleAddToCart = async () => {
    if (!databaseUser) {
      window.location.href = "/login";
      return;
    }

    setIsAdding(true);
    try {
      await addCartItem({
        id: product.id,
        name: product.name,
        duration: product.duration,
        price: databaseUser?.member ? product.member_price : product.non_member_price,
      });
    } finally {
      setIsAdding(false);
    }
  };

  const memberPrice =
    typeof product.member_price === "string"
      ? parseFloat(product.member_price)
      : product.member_price;
  const nonMemberPrice =
    typeof product.non_member_price === "string"
      ? parseFloat(product.non_member_price)
      : product.non_member_price;
  const currentPrice = databaseUser?.member ? memberPrice : nonMemberPrice;
  const savings =
    Number.isFinite(memberPrice) && Number.isFinite(nonMemberPrice)
      ? nonMemberPrice - memberPrice
      : 0;

  const displayPrice = (price: number | string, isConsultation?: boolean) => {
    if (isConsultation) {
      return "Needs Consultation";
    }
    if (typeof price === "string") {
      return price;
    }
    return price === 0 ? "FREE" : `$${Number(price).toFixed(2)}`;
  };

  const currentPriceLabel = product.consultation
    ? "Schedule Consultation"
    : `Add to Cart - ${displayPrice(currentPrice, false)}`;

  return (
    <>
      <Header />
      <main className="relative min-h-screen bg-homePageGray-100 pt-20 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />

        <nav className="px-4 py-4 sm:px-6 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-xs text-secondary-content/80 sm:text-sm">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span>›</span>
            <Link href={`/${params.slug}`} className="transition-colors hover:text-white">
              {selectedCategory.category_name}
            </Link>
            <span>›</span>
            <span className="text-accent">{product.name}</span>
          </div>
        </nav>

        <div className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div>
                <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-accent/90">
                  {selectedCategory.category_name}
                </p>
                <p className="mt-3 text-base text-secondary-content/90 sm:text-lg">
                  Expected Duration:{" "}
                  <span className="font-medium text-accent">
                    {product.duration} hour{product.duration !== 1 ? "s" : ""}
                  </span>
                </p>

                <div className="mt-5 rounded-2xl border border-secondary/40 bg-[#0a1629]/90 p-4 sm:mt-6 sm:p-5">
                  <h2 className="text-2xl font-semibold sm:text-3xl">What&apos;s Included</h2>
                  <ul className="mt-3 space-y-2 text-secondary-content/90">
                    {product.description?.map((desc, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                  {product.notes && (
                    <p className="mt-4 rounded-lg border border-accent/25 bg-accent/10 px-3 py-2 text-sm text-secondary-content">
                      <strong>Important Note:</strong> {product.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-accent/35 bg-[#0a1629]/95 p-4 sm:p-6">
                {product.consultation ? (
                  <div className="space-y-5">
                    <div>
                      <p className="text-sm text-secondary-content/80">Service Type</p>
                      <p className="mt-1 text-2xl font-semibold text-accent sm:text-3xl">
                        Needs Consultation
                      </p>
                    </div>
                    <Link
                      href="/consultation"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0f6ea5] to-[#3d73ff] px-5 py-3 text-base font-semibold text-white transition-all hover:brightness-110 sm:px-6 sm:py-3.5 sm:text-lg"
                    >
                      <CalendarCheck2 className="h-5 w-5" />
                      {currentPriceLabel}
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="border-b border-secondary/35 pb-4">
                      <p className="text-sm text-secondary-content/80">Member Price</p>
                      <p className="mt-1 text-4xl font-semibold leading-none text-accent sm:text-5xl">
                        {displayPrice(memberPrice, false)}
                      </p>
                    </div>

                    <div className="border-b border-secondary/35 pb-4">
                      <p className="text-sm text-secondary-content/80">Non-Member Price</p>
                      <p className="mt-1 text-4xl font-semibold leading-none text-white sm:text-5xl">
                        {displayPrice(nonMemberPrice, false)}
                      </p>
                    </div>

                    {savings > 0 && (
                      <div className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-center text-base font-semibold text-accent sm:text-xl">
                        Save ${Number(savings).toFixed(2)} with membership
                      </div>
                    )}

                    <button
                      onClick={handleAddToCart}
                      disabled={isAdding}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0f6ea5] to-[#3d73ff] px-5 py-3 text-base font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:px-6 sm:py-3.5 sm:text-lg"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      {isAdding ? "Adding..." : currentPriceLabel}
                    </button>
                  </div>
                )}

                <p className="mt-4 text-center text-sm text-secondary-content/80">
                  {databaseUser?.member
                    ? "Member pricing applied"
                    : "Sign up for membership to save money"}
                </p>
              </div>
            </section>

            <section className="mt-12 sm:mt-14">
              <p className="text-center text-xs uppercase tracking-[0.2em] text-accent/90">
                Services
              </p>
              <h3 className="mt-2 text-center text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Other {selectedCategory.category_name} Services
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {selectedCategory.products
                  .filter((p) => p.id !== product.id)
                  .slice(0, 3)
                  .map((relatedProduct) => (
                    <Link
                      key={relatedProduct.id}
                      href={`/${params.slug}/${slugify(relatedProduct.name)}`}
                      className="group"
                    >
                      <div className="h-full rounded-2xl border border-secondary/40 bg-[#0a1629]/90 p-4 sm:p-5 transition-colors hover:border-accent/60">
                        <h4 className="text-2xl font-medium leading-tight text-white sm:text-3xl">
                          {relatedProduct.name}
                        </h4>
                        <p className="mt-2 text-sm text-secondary-content/80">
                          {selectedCategory.category_name} •{" "}
                          {relatedProduct.consultation
                            ? "Consultation"
                            : "Installation"}{" "}
                          • {relatedProduct.duration} hour
                          {relatedProduct.duration !== 1 ? "s" : ""}
                        </p>
                        <p className="mt-4 text-3xl font-semibold text-accent sm:text-4xl">
                          {displayPrice(relatedProduct.member_price, relatedProduct.consultation)}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-base font-medium text-accent">
                          View Details
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
