import { Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Logo from "../../../public/logoName.svg";
import Image from "next/image";
import Link from "next/link";
import { CiLocationOn } from "react-icons/ci";

export default function Footer() {
  return (
    <footer className="w-full pb-3 pt-12 bg-homePageGray-100 flex flex-col items-center justify-between text-white px-4">
      <section className="flex flex-col lg:flex-row w-full max-w-6xl justify-around items-center gap-10 mb-4 text-center">
        <Image src={Logo} height={360} width={360} alt="Logo" />
        <div className="flex flex-col items-center gap-2 justify-center mt-2 lg:mt-0">
          <h3 className="mb-2 font-medium">Get in touch</h3>
          <a href="mailto:contact@skylinehometech.com" className="flex justify-center items-center break-all text-sm sm:text-base">
            <MdOutlineEmail size={24} />
            <span className="ml-2">contact@skylinehometech.com</span>
          </a>
          <a href="tel:8012144083" className="flex justify-center items-center">
            <Phone />
            <span className="ml-2">801 214 4083</span>
          </a>
          <div className="text-[#D9D9D9] flex justify-center items-center gap-6 pb-8">
            <Link
              href={
                "https://www.tiktok.com/@skylinehometech?_t=8od0rORlq3T&_r=1"
              }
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
        </div>
        <div className="flex flex-col items-center">
          <h3 className="font-medium mb-2">Location</h3>
          <div className="flex items-center justify-center text-sm sm:text-base">
            <CiLocationOn className="text-white w-6 h-6" />
            <span className="ml-2">Salt Lake Valley, Utah, USA</span>
          </div>
        </div>
      </section>
      <section className="flex justify-center w-full max-w-6xl items-center flex-col gap-2 pt-4 border-t border-secondary/30">
        <span className="text-white text-xs py-1 text-center">
          @ 2025 Skyline Home Technologies LLC. All rights reserved.
        </span>
        <div className="flex flex-wrap justify-center gap-4">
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
      </section>
    </footer>
  );
}
