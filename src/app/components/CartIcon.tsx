import Link from "next/link";
import { useCart } from "../components/utils/useCart";

export default function CartIcon() {
  const { cartItems, cartPrice } = useCart();
  let itemsOnCart = 0;
  cartItems.map((item) => {
    itemsOnCart = itemsOnCart + item.quantity;
  });
  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator">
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
          <span className="badge badge-sm indicator-item bg-info text-white">{itemsOnCart}</span>
        </div>
      </div>
      <div
        tabIndex={0}
        className="mt-3 z-[1] card card-compact dropdown-content w-52 bg-primary-content border border-secondary/40 shadow"
      >
        <div className="card-body">
          <span className="font-bold text-lg">{itemsOnCart} Items</span>
          <span className="text-info">Subtotal: ${cartPrice}</span>
          <div className="card-actions">
            <Link href={"/cartCheckout"} className="w-full">
              <button className="w-full bg-info text-white font-medium py-2 px-4 rounded-lg hover:brightness-110 hover:saturate-125">
                View cart
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
