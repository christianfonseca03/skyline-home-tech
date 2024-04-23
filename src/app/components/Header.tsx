import Link from "next/link";
import products from "../../../products.json";
import CartIcon from "./CartIcon";
import { Phone } from "lucide-react";
import ProfileIcon from "./ProfileIcon";
import { Categories } from "../types/categoriesType";

import LogoName from "../../../public/skyline-logo-name.svg";

export default function Header() {
  const categories: Categories = products;
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            <img src={LogoName.src} alt="" className="h-10" />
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
            <details>
              <summary>Services</summary>
              <ul className="p-2">
                {Object.keys(categories).map((category: string) => (
                  <li key={category}>
                    <Link href={`/${category}`}>
                      {categories[category].category_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li>
            <a>Consultation</a>
          </li>
          <li>
            <a>Membership</a>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-4 pr-4">
        <div className="flex items-center gap-3">
          <Phone />
          <span>8012144083</span>
        </div>
        <CartIcon />
        <ProfileIcon />
      </div>
    </div>
  );
}
