"use client";
import Header from "../components/Header";
import { useCart } from "../components/utils/useCart";

export default function CheckoutPage() {
  const { cartItems, cartPrice } = useCart();
  return (
    <>
      <Header />
      <main className="pt-14 bg-bgBlue-200  min-h-screen text-white flex flex-col items-center">
        <div className="bg-bgBlue-300 h-min md:w-3/4 w-full xl:px-80 md:px-20 lg:px-36 shadow-xl">
          <h1 className="text-center text-4xl font-medium pb-8 pt-8">
            My Order
          </h1>
          <ul className="flex flex-col justify-center">
            {cartItems.map((item) => (
              <li
                className="grid grid-cols-4 md:gap-8 pb-2 py-4 md:py2 pl-8 md:pl-0"
                key={item.id}
              >
                <p className="col-span-2">{item.name}</p>
                <p className="col-span-1">${item.price}</p>
                <p className="col-span-1">{item.quantity}x</p>
              </li>
            ))}
          </ul>
          <h2 className="pt-4 text-xl text-center">Total: ${cartPrice}</h2>
          <div className="flex justify-center">
            <button
              role="button"
              className="btn btn-outline btn-accent mt-8 mb-8 rounded-full lg:text-lg text-base"
            >
              Payment
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
