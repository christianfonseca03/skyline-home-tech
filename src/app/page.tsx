import Link from "next/link";
import Header from "./components/Header";
import TopServices from "./components/TopServices";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { Phone } from "lucide-react";
import Image from "next/image";
import Utah from "../../public/utah.png";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20 bg-bgBlue-300 text-white">
        <section className="flex lg:flex-row flex-col lg:justify-around lg:items-start items-center mb-16">
          <div className="flex flex-col">
            <h1 className="lg:text-7xl text-5xl leading-snug lg:text-start text-center font-semibold mb-4">
              We make <br /> your needs <br /> our priority.
            </h1>
            <h3 className="text-xl mb-12 lg:mb-0 text-center lg:text-start">
              <span className="text-accent">Quality</span>,{" "}
              <span className="text-accent">speed</span> and{" "}
              <span className="text-accent">efficiency</span> in each <br />{" "}
              service.
            </h3>
          </div>
          <div className="flex flex-col justify-center items-center border-4 rounded-3xl border-accent shadow-2xl shadow-gray-500 px-6 py-24">
            <h2 className="text-3xl font-semibold mb-8 text-center">
              Membership
            </h2>
            <p className="text-xl mb-8 text-center">
              Save up to 60% on your next <br /> service and get unlimited
              support!
            </p>
            <h3 className="text-3xl">
              Only $199.<span className="text-sm">99</span> per year!
            </h3>
            <button
              role="button"
              className="btn btn-outline btn-accent w-2/4 mt-8 rounded-full lg:text-lg text-base"
            >
              <Link href={"/membership"}>More info here</Link>
            </button>
          </div>
        </section>
        <div className="bg-[#637890] text-center text-3xl py-4 font-extralight">
          THE JOB DOES NOT END TILL YOUR HAPPY - 100% SATISFACTION GUARANTEE
        </div>
        <TopServices />
        <div className="bg-[#D9D9D9] flex flex-col items-center justify-center mt-16">
          <button
            role="button"
            className="btn btn-outline btn-accent rounded-full text-lg my-4"
          >
            <Link href={"/login"}>Login</Link>
          </button>
          <div className="bg-[#637890] w-full py-2 text-center">
            <Link href={"/"} className="text-lg">
              Back to top
            </Link>
          </div>
        </div>
      </main>
      <footer className="w-full pt-16 bg-bgBlue-300 flex flex-col items-center justify-center">
        <div className="text-[#D9D9D9] flex justify-center items-center gap-6 pb-8">
          <Link
            href={"https://www.tiktok.com/@skylinehometech?_t=8od0rORlq3T&_r=1"}
            target="_blank"
          >
            <FaTiktok size={24} />
          </Link>
          <Link
            href={
              "https://www.instagram.com/skylinehometech?igsh=azN3emVvY2dvczVz&utm_source=qr"
            }
            target="_blank"
          >
            <FaInstagram size={24} />
          </Link>
          <Link
            href={
              "https://www.facebook.com/profile.php?id=61563977696607&mibextid=LQQJ4d"
            }
            target="_blank"
          >
            <FaFacebook size={24} />
          </Link>
        </div>
        <div className="text-[#D9D9D9] flex justify-center flex-col lg:flex-row items-center gap-4 pb-8">
          <div className="flex justify-center items-center">
            <MdOutlineEmail size={24} />
            <span className="ml-2">contact@skylinehometech.com</span>
          </div>
          <div className="flex justify-center items-center">
            <Phone />
            <span className="ml-2">8012144083</span>
          </div>
        </div>
        <div className="text-[#D9D9D9] flex gap-4 pb-4">
          <Image src={Utah} height={30} width={34} alt="Utah flag" />
          <span>Salt Lake Valley, Utah, USA</span>
        </div>
        <div className="flex gap-2 py-2">
          <Link
            href={"/PrivacyPolicy.pdf"}
            target="_blank"
            className="text-white text-xs"
          >
            Privacy Policy
          </Link>
          <Link
            href={"/TermsandServices.pdf"}
            target="_blank"
            className="text-white text-xs"
          >
            Terms and Conditions
          </Link>
        </div>
        <span className="text-white text-xs py-2">
          @ 2024 Skyline Home Technologies LLC. All rights reserved.
        </span>
      </footer>
    </>
  );
}
