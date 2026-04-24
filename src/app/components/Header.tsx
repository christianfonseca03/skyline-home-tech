"use client";

import Link from "next/link";
import products from "../../../products.json";
import CartIcon from "./CartIcon";
import { Phone } from "lucide-react";
import ProfileIcon from "./ProfileIcon";
import { Categories } from "../types/categoriesType";
import LogoName from "../../../public/logoName.svg";
import Image from "next/image";
import { useCheckSession } from "./utils/useCheckSession";

export default function Header() {
  const categories: Categories = products;
  const sessionExists = useCheckSession();
  return (
    <div className="fixed top-0 left-0 w-full navbar bg-base-100 text-base-content z-50 h-20 border-b border-secondary/40">
      <div className="lg:navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-20 p-2 rounded-box w-56 max-h-[70vh] overflow-y-auto bg-base-100 text-base-content border border-secondary/40"
          >
            <li>
              <a>Services</a>
              <ul className="p-2">
                {Object.keys(categories).map((category: string) => (
                  <li key={category}>
                    <Link href={`/${category}`}>
                      {categories[category].category_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href={"/consultation"}>Consultation</Link>
            </li>
            <li>
              <Link href={"/membership"}>Membership</Link>
            </li>
            <li>
              <Link href={"/business"}>Business</Link>
            </li>
            <li>
              <Link href={"/partnership"}>Partnership</Link>
            </li>
            <li>
              <Link href={"/#faq"}>FAQ</Link>
            </li>
          </ul>
        </div>
        <Link href={"/"} className="hidden lg:flex items-center">
          <div className="relative lg:h-10 lg:w-56">
            <Image src={LogoName} alt="logo" fill priority />
          </div>
        </Link>
        <Link href={"/"} className="lg:hidden flex items-center">
          <div className="relative h-12 w-36">
            <Image src={LogoName} alt="logo" fill priority />
          </div>
        </Link>
      </div>
      <div className="lg:navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 z-20 text-base-content">
          <li className="flex flex-row">
            <details>
              <summary>Services</summary>
              <ul className="p-2 bg-base-100 text-base-content border border-secondary/40">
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
            <Link href={"/consultation"}>Consultation</Link>
          </li>
          <li>
            <Link href={"/membership"}>Membership</Link>
          </li>
          <li>
            <Link href={"/business"}>Business</Link>
          </li>
          <li>
            <Link href={"/partnership"}>Partnership</Link>
          </li>
          <li>
            <Link href={"/#faq"}>FAQ</Link>
          </li>
        </ul>
      </div>
      {sessionExists ? (
        <div className="navbar-end lg:gap-4 gap-2 pr-4">
          <div className="md:flex items-center gap-3 hidden">
            <Phone className="h-5 text-secondary-content/80" />
            <span className="text-sm text-secondary-content/80">8012144083</span>
          </div>
          <CartIcon />
          <ProfileIcon />
        </div>
      ) : (
        <div className="navbar-end lg:gap-4 gap-2 pr-4">
          <div className="md:flex items-center gap-3 hidden">
            <Phone className="h-5 text-secondary-content/80" />
            <span className="text-sm text-secondary-content/80">8012144083</span>
          </div>
          <ProfileIcon />
        </div>
      )}
    </div>
  );
}
