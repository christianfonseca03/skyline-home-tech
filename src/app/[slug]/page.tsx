"use client";

import products from "../../../products.json";
import Header from "../components/Header";
import { Categories } from "../types/categoriesType";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import { useRef } from "react";
import Image from "next/image";
import { useCart } from "../components/utils/useCart";
import Link from "next/link";
import { useIsMember } from "../components/utils/useIsMember";

interface CategoryProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage(props: CategoryProps) {
  const categories: Categories = products;
  const selectedCategory = categories[props.params.slug];
  const swiper = useSwiper();
  const swiperRef = useRef<any>(null);
  const { addCartItem } = useCart();
  const isMember = useIsMember();

  const swiperBtn = (slide: number) => {
    swiperRef.current?.swiper.slideTo(slide);
  };

  return (
    <>
      <Header />
      <main className="flex flex-col justify-center items-center bg-gradient-to-b from-bgBlue-300 from-35% via-bgBlue-200 via-75%  to-bgBlue-100 text-white">
        <section className="flex flex-col text-center mb-16 lg:mt-4 mt-10">
          <h1 className="lg:text-5xl text-3xl mt-8">
            {selectedCategory.category_name}
          </h1>
          <div className="flex justify-center relative min-w-96 min-h-96 lg:min-h-[500px] lg:min-w-[500px] z-10">
            <Image
              src={`/assets/${selectedCategory.img}.svg`}
              alt="img banner"
              fill
              priority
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
          <div className="flex flex-col h-full w-full">
            <div className="grid-flow-row grid grid-cols-4 px-8 lg:flex lg:justify-center text-xs lg:text-sm lg:gap-4 gap-2 lg:px-[5%] lg:mb-8 mb-16">
              {selectedCategory.products.map((product, index) => (
                <button onClick={() => swiperBtn(index)} key={index}>
                  {product.name}
                </button>
              ))}
            </div>
            <Swiper
              breakpoints={{
                340: {
                  slidesPerView: 1,
                  spaceBetween: 15,
                },
                700: {
                  spaceBetween: 15,
                  slidesPerView: 2,
                },
              }}
              freeMode={true}
              pagination={{
                clickable: true,
              }}
              modules={[FreeMode, Pagination]}
              loop={true}
              ref={swiperRef}
              className="max-w-[95%] lg:max-w-[90%]"
            >
              {selectedCategory.products.map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="card w-full mb-16 bg-gradient-to-b from-cardBlue-100 to-bgBlue-300 shadow-lg">
                    <div className="lg:h-64 h-80 lg:rounded-t-lg rounded-lg text-white">
                      <h2 className="text-center pt-3 text-2xl lg:text-3xl mb-6">
                        {product.name}
                      </h2>
                      <ul>
                        {product.description?.map((product) => (
                          <li
                            className="lg:mt-2 mt-1 text-base pl-8"
                            key={product}
                          >
                            {product}
                          </li>
                        ))}
                      </ul>
                      {product.notes ? (
                        <p className="lg:text-sm text-xs ml-8 lg:mt-4 mt-2">
                          * {product.notes}
                        </p>
                      ) : null}
                    </div>
                    <div className="card-body">
                      <h2 className="card-title lg:text-2xl">Pricing</h2>
                      <p>Members price: {product.member_price}</p>
                      <p>Non-Members price: {product.non_member_price}</p>
                      {product.consultation ? (
                        <div
                          role="button"
                          className="btn btn-accent btn-outline mt-8 rounded-full"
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
                          <Link
                            href={"https://forms.gle/UMdJH9qnnAPMEp6B6"}
                            target="_blank"
                          >
                            Consultation
                          </Link>
                        </div>
                      ) : (
                        <div
                          role="button"
                          className="btn btn-accent btn-outline mt-8 rounded-full"
                          onClick={() => {
                            addCartItem({
                              id: product.id,
                              name: product.name,
                              price: product.non_member_price,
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
        </div>
        <div className="flex flex-col items-center mt-10 lg:mt-8 mb-10 lg:mb-12">
          <p className="text-center px-10">
            Project in Doubt? Schedule a Consultation, We&apos;ll Deploy
            Advanced Tech for You!
          </p>
          <button
            role="button"
            className="btn btn-outline btn-accent w-2/4 mt-8 rounded-full text-lg"
          >
            Consultation
          </button>
        </div>
      </main>
    </>
  );
}
