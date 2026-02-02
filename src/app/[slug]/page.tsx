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

  if (!selectedCategory) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-homePageGray-100 text-white">
        {/* Category Header */}
        <section className="relative flex flex-col items-center text-center py-20 lg:py-28 overflow-hidden">
          
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Icon container with enhanced styling */}
            <div className="relative group mb-12">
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
            <div className="mb-8 space-y-2">
              <h1 className="text-5xl lg:text-7xl font-extralight text-white leading-tight">
                {selectedCategory.category_name}
              </h1>
              <div className="w-24 h-[1px] bg-white mx-auto rounded-full"></div>
            </div>

            {/* Description with improved styling */}
            <div className="max-w-3xl px-8">
              {selectedCategory.description.map((desc, index) => (
                <p key={index} className="text-xl lg:text-2xl mb-3 text-gray-100 leading-relaxed font-light">
                  {desc}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-8 lg:px-16 pb-16">
          <h2 className="text-3xl font-extralight text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {selectedCategory.products.map((product) => (
              <Link
                key={product.id}
                href={`/${params.slug}/${product.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 h-44 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-xl border border-white/20">
                  <div className="flex flex-col h-full">
                    <h3 className="text-lg font-extralight mb-3 group-hover:text-accent transition-colors line-clamp-2 min-h-[3.5rem]">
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
                            <p className="text-xs text-gray-300">Member</p>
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
                            <p className="text-xs text-gray-300">Non-Member</p>
                            <p className="text-sm text-gray-200">
                              {typeof product.non_member_price === 'string'
                                ? product.non_member_price
                                : `$${Number(product.non_member_price).toFixed(2)}`
                              }
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="text-center">
                        <span className="inline-block bg-buttonBlue-100 text-white px-3 py-1.5 rounded-lg text-xs font-medium group-hover:bg-newBlue-200 transition-colors w-full">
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
        <section className="text-center py-16 px-8">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
            <p className="text-lg mb-8">
              Our experts are here to help you find the perfect solution for your needs.
            </p>
            <Link
              href="/consultation"
              className="inline-block bg-accent hover:bg-accent/90 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Schedule Free Consultation
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
