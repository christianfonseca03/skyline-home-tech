"use client";

import products from "../../../products.json";
import Header from "../components/Header";
import { Categories } from "../types/categoriesType";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { useCart } from "../components/utils/useCart";
import Link from "next/link";
import { useDatabaseUser } from "../components/utils/useDatabaseUser";
import { useRouter } from "next/navigation";
import Check from "../../../public/assets/check.png";

interface CategoryProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryProps) {
  const router = useRouter();
  const categories: Categories = products;
  const selectedCategory = categories[params.slug];
  const swiperRef = useRef<any>(null);
  const { addCartItem } = useCart();
  const { databaseUser } = useDatabaseUser();

  useEffect(() => {
    if (!selectedCategory) {
      router.replace("/404");
      return;
    }

    const hash = window.location.hash;
    if (hash.startsWith("#product-")) {
      const productId = parseInt(hash.replace("#product-", ""), 10);
      const slideIndex = selectedCategory.products.findIndex(
        (product) => product.id === productId
      );
      if (slideIndex !== -1) {
        swiperRef.current?.swiper.slideTo(slideIndex);
      }
    }
  }, [selectedCategory, router]);

  const handleSlideTo = (index: number) => {
    swiperRef.current?.swiper.slideTo(index);
  };

  if (!selectedCategory) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Header />
      <main className="pt-20 flex flex-col justify-center items-center bg-gradient-to-b bg-newBlue-100 text-white">
        <section className="flex flex-col text-center mb-16 lg:mt-4 mt-10">
          <h1 className="lg:text-5xl text-3xl mt-8">
            {selectedCategory.category_name}
          </h1>
          <div className="relative min-w-96 min-h-96 lg:min-h-[500px] lg:min-w-[500px] z-10">
            <Image
              src={`/assets/${selectedCategory.img}.svg`}
              alt={`${selectedCategory.category_name} banner`}
              fill
              priority
              className="object-contain"
            />
          </div>
          {selectedCategory.description.map((desc, index) => (
            <p key={index} className="text-xl mb-1 px-8 lg:px-0">
              {desc}
            </p>
          ))}
        </section>
        <div className="flex flex-col w-full items-center">
          <h2 className="text-3xl mb-8">Our Services:</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-8 lg:px-[5%] mb-16">
            {selectedCategory.products.map((product, index) => (
              <button
                key={product.id}
                onClick={() => handleSlideTo(index)}
                className="btn btn-outline text-white"
              >
                {product.name}
              </button>
            ))}
          </div>
          <Swiper
            breakpoints={{
              340: { slidesPerView: 1, spaceBetween: 15 },
              700: { slidesPerView: 2, spaceBetween: 15 },
            }}
            freeMode={true}
            pagination={{ clickable: true }}
            modules={[FreeMode, Pagination]}
            loop={true}
            ref={swiperRef}
            className="max-w-[95%] lg:max-w-[90%]"
          >
            {selectedCategory.products.map((product) => (
              <SwiperSlide key={product.id} id={`product-${product.id}`}>
                <div className="card w-full mb-16 bg-homePageGray-100 shadow-lg">
                  <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white">
                    <h2 className="text-center pt-3 text-2xl lg:text-3xl mb-6">
                      {product.name}
                    </h2>
                    <ul>
                      {product.description?.map((desc, index) => (
                        <li key={index} className="lg:mt-2 mt-1 text-base pl-8">
                          <img
                            src={Check.src}
                            alt="Check"
                            className="inline-block w-4 h-4 mr-2"
                          />
                          {desc}
                        </li>
                      ))}
                    </ul>
                    {product.notes && (
                      <p className="lg:text-sm text-xs ml-8 lg:mt-4 mt-2">
                        * {product.notes}
                      </p>
                    )}
                  </div>
                  <div className="card-body">
                    <h2 className="card-title lg:text-2xl">Pricing</h2>
                    <p>Members price: {product.member_price}</p>
                    <p>Non-Members price: {product.non_member_price}</p>
                    {product.consultation ? (
                      <div
                        role="button"
                        className="btn btn-accent mt-8 rounded-full flex"
                      >
                        <Link
                          href={"https://forms.gle/UMdJH9qnnAPMEp6B6"}
                          target="_blank"
                          className="w-full"
                        >
                          Consultation
                        </Link>
                      </div>
                    ) : (
                      <div
                        role="button"
                        className="btn btn-accent mt-8 rounded-full"
                        onClick={() => {
                          addCartItem({
                            id: product.id,
                            name: product.name,
                            duration: product.duration,
                            price: databaseUser?.member
                              ? product.member_price
                              : product.non_member_price,
                          });
                        }}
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
                        Add to Cart
                      </div>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="flex flex-col items-center mt-10 lg:mt-8 mb-10 lg:mb-12">
          <p className="text-center px-10">
            Project in Doubt? Schedule a Consultation, We&apos;ll Deploy
            Advanced Tech for You!
          </p>
          <Link href="https://forms.gle/UMdJH9qnnAPMEp6B6" target="_blank">
            <button className="btn btn-accent mt-8 rounded-full text-lg">
              Consultation
            </button>
          </Link>
        </div>
      </main>
    </>
  );
}
