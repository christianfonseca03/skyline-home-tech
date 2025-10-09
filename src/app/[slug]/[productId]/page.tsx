"use client";

import products from "../../../../products.json";
import Header from "../../components/Header";
import { Categories } from "../../types/categoriesType";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCart } from "../../components/utils/useCart";
import { useDatabaseUser } from "../../components/utils/useDatabaseUser";
import { useState } from "react";
import Check from "../../../../public/assets/check.png";

interface ProductProps {
  params: {
    slug: string;
    productId: string;
  };
}

export default function ProductPage({ params }: ProductProps) {
  const categories: Categories = products;
  const selectedCategory = categories[params.slug];
  const productId = parseInt(params.productId);
  const product = selectedCategory?.products.find(p => p.id === productId);
  const { addCartItem } = useCart();
  const { databaseUser } = useDatabaseUser();
  const [isAdding, setIsAdding] = useState(false);

  if (!selectedCategory || !product) {
    notFound();
  }

  const handleAddToCart = async () => {
    // Verificar se o usuário está logado
    if (!databaseUser) {
      // Redirecionar para a página de login se não estiver logado
      window.location.href = '/login';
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

  const memberPrice = typeof product.member_price === 'string' ? parseFloat(product.member_price) : product.member_price;
  const nonMemberPrice = typeof product.non_member_price === 'string' ? parseFloat(product.non_member_price) : product.non_member_price;
  const currentPrice = databaseUser?.member ? memberPrice : nonMemberPrice;
  const savings = nonMemberPrice - memberPrice;

  // Helper function to display price or consultation text
  const displayPrice = (price: number | string, isConsultation: boolean | undefined) => {
    if (isConsultation) {
      return "Needs Consultation";
    }
    if (typeof price === 'string') {
      return price;
    }
    return price === 0 ? 'FREE' : `$${Number(price).toFixed(2)}`;
  };

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-gradient-to-b bg-newBlue-100 text-white">
        {/* Breadcrumb */}
        <nav className="px-8 lg:px-16 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-blue-200 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-gray-400">›</span>
            <Link 
              href={`/${params.slug}`} 
              className="text-blue-200 hover:text-white transition-colors"
            >
              {selectedCategory.category_name}
            </Link>
            <span className="text-gray-400">›</span>
            <span className="text-gray-300">{product.name}</span>
          </div>
        </nav>

        <div className="px-8 lg:px-16 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Product Image/Icon */}
              <div className="flex justify-center items-center">
                <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                  <Image
                    src={`/assets/${selectedCategory.img}.svg`}
                    alt={`${product.name} service`}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                    {product.name}
                  </h1>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                      {selectedCategory.category_name}
                    </span>
                    <span className="text-gray-300">
                      Duration: {product.duration} hour{product.duration !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  {product.consultation ? (
                    <div className="text-center">
                      <span className="text-2xl font-bold text-newBlue-300">
                        Needs Consultation
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Member Price:</span>
                        <span className="text-2xl font-bold text-newBlue-300">
                          {displayPrice(memberPrice, product.consultation)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Non-Member Price:</span>
                        <span className="text-xl text-gray-200">
                          {displayPrice(nonMemberPrice, product.consultation)}
                        </span>
                      </div>
                      {savings > 0 && (
                        <div className="pt-2 border-t border-white/20">
                          <p className="text-sm text-yellow-200">
                            💡 Save ${Number(savings).toFixed(2)} with membership!
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Add to Cart / Consultation */}
                <div className="space-y-4">
                  {product.consultation ? (
                    <Link
                      href="/consultation"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                      <span>Schedule Consultation</span>
                    </Link>
                  ) : (
                    <button
                      onClick={handleAddToCart}
                      disabled={isAdding}
                      className="w-full bg-buttonBlue-100 hover:bg-newBlue-200 disabled:bg-gray-600 text-white font-bold py-4 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span>
                        {isAdding ? 'Adding...' : `Add to Cart - $${Number(currentPrice).toFixed(2)}`}
                      </span>
                    </button>
                  )}
                  
                  <p className="text-sm text-gray-300 text-center">
                    {databaseUser?.member 
                      ? "✅ Member pricing applied" 
                      : "💡 Sign up for membership to save money!"
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* What's Included */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 mr-2 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {product.description && product.description.map((desc, index) => (
                    <li key={index} className="flex items-start">
                      <Image
                        src={Check}
                        alt="Check"
                        width={16}
                        height={16}
                        className="mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-gray-200">{desc}</span>
                    </li>
                  ))}
                </ul>
                
                {product.notes && (
                  <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                    <p className="text-yellow-200 text-sm">
                      <strong>Important Note:</strong> {product.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Service Information */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 mr-2 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Service Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Service Duration:</span>
                    <span className="text-white font-medium">
                      {product.duration} hour{product.duration !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Category:</span>
                    <span className="text-white font-medium">
                      {selectedCategory.category_name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Service Type:</span>
                    <span className="text-white font-medium">
                      {product.consultation ? 'Consultation Required' : 'Direct Service'}
                    </span>
                  </div>
                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm text-gray-300">
                      All services include professional setup, testing, and basic training on usage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Services */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-8 text-center">
                Other {selectedCategory.category_name} Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedCategory.products
                  .filter(p => p.id !== product.id)
                  .slice(0, 3)
                  .map((relatedProduct) => (
                    <Link
                      key={relatedProduct.id}
                      href={`/${params.slug}/${relatedProduct.id}`}
                      className="group"
                    >
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 h-full transition-all duration-300 hover:bg-white/20 hover:scale-105 border border-white/20">
                        <h4 className="text-lg font-semibold mb-3 group-hover:text-blue-200 transition-colors">
                          {relatedProduct.name}
                        </h4>
                        <p className="text-sm text-gray-300 mb-4">
                          Duration: {relatedProduct.duration} hour{relatedProduct.duration !== 1 ? 's' : ''}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-newBlue-300 font-bold">
                            ${relatedProduct.member_price === 0 ? 'FREE' : Number(relatedProduct.member_price).toFixed(2)}
                          </span>
                          <span className="text-blue-200 text-sm group-hover:text-white transition-colors">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}