import Link from "next/link";
import products from "../../../products.json";
import { Product as ProductType } from "../types/productType";
import { Products as ProductsTypes } from "../types/productsType";

import LogoName from "../../../public/skyline-logo-name.svg"

export default function Header() {
  const typedProducts: ProductsTypes = products;
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost">
           <img src={LogoName.src} alt="" className="h-14" />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <a>Parent</a>
              <ul className="p-2">
                <li>
                  <a>Submenu 1</a>
                </li>
                <li>
                  <a>Submenu 2</a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li className="flex flex-row">
            {Object.keys(typedProducts).map((category: string) => (
              <details key={category}>
                <summary>{category}</summary>
                <ul className="p-2">
                  {typedProducts[category].map((product: ProductType) => (
                    <li>
                      <Link href={`/product/${product.id}`} key={product.id}>
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Login</a>
      </div>
    </div>
  );
}
