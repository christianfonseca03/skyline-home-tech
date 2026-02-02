import { Metadata } from "next";
import products from "../../../products.json";
import Header from "../components/Header";
import { Categories } from "../types/categoriesType";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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

  if (!selectedCategory) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="relative pt-20 min-h-screen bg-homePageGray-100 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        {/* Category Header */}
        <section className="relative flex flex-col items-center text-center py-12 md:py-16 lg:py-20 px-4">
          
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Icon container with enhanced styling */}
            <div className="relative group mb-8 md:mb-12">
              <div className="relative w-56 h-36 lg:w-80 lg:h-48 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-2xl group-hover:scale-105 transition-all duration-500 overflow-hidden">
                <Image
                  src={`/assets/${selectedCategory.img}.svg`}
                  alt={`${selectedCategory.category_name} icon`}
                  fill
                  priority
                  className="object-cover filter drop-shadow-lg"
                />
              </div>
            </div>

            {/* Title with enhanced typography */}
            <div className="mb-6 md:mb-8 space-y-2 w-full max-w-[100vw]">
              <h1 className="text-3xl md:text-5xl lg:text-7xl font-extralight text-white leading-tight break-words whitespace-normal tracking-tight">
                {formattedTitle}
              </h1>
              <div className="w-24 h-[1px] bg-white mx-auto rounded-full"></div>
            </div>

            
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-4 sm:px-6 lg:px-12 pb-12 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 xl:gap-10 max-w-7xl mx-auto">
            {selectedCategory.products.map((product) => (
              <Link
                key={product.id}
                href={`/${params.slug}/${product.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`}
                className="group block h-full"
              >
                <div className="rounded-2xl bg-secondary/30 border border-secondary/30 p-5 md:p-6 min-h-48 h-auto overflow-hidden transition-all duration-300 hover:bg-secondary/40 hover:scale-[1.02] hover:shadow-lg">
                  <div className="flex flex-col h-full">
                    <h3 className="text-lg font-extralight mb-2 md:mb-3 group-hover:text-accent transition-colors line-clamp-2 min-h-[3rem] text-base-content">
                      {product.name}
                    </h3>
                    
                    <div className="mt-auto">
                      {product.consultation ? (
                        <div className="text-center mb-3">
                          <p className="text-lg font-bold text-accent">
                            Needs Consultation
                          </p>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center mb-3">
                          <div>
                            <p className="text-xs text-secondary-content/80">Member</p>
                            <p className="text-lg font-bold text-accent">
                              {product.member_price === 0 
                                ? 'FREE' 
                                : typeof product.member_price === 'string'
                                  ? product.member_price
                                  : `$${Number(product.member_price).toFixed(2)}`
                              }
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-secondary-content/80">Non-Member</p>
                            <p className="text-sm text-secondary-content/80">
                              {typeof product.non_member_price === 'string'
                                ? product.non_member_price
                                : `$${Number(product.non_member_price).toFixed(2)}`
                              }
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="text-center">
                        <span className="inline-block rounded-full px-3.5 py-2 md:px-4 md:py-2 text-xs font-medium w-full text-white bg-info border-0 hover:brightness-110 hover:saturate-125 transition-colors shadow-sm">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-12 md:py-16 px-4 sm:px-6 md:px-8">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
            <p className="text-lg mb-8">
              Our experts are here to help you find the perfect solution for your needs.
            </p>
            <Link
              href="/consultation"
              className="inline-block rounded-full bg-info text-white font-bold py-3 px-8 transition-colors hover:brightness-110 hover:saturate-125 shadow"
            >
              Schedule Free Consultation
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
