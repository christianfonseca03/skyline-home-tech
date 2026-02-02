import { Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Logo from "../../../public/logoName.svg";
import Image from "next/image";
import Link from "next/link";
import { CiLocationOn } from "react-icons/ci";

export default function Footer() {
  return (
    <footer className="w-full pb-2 pt-12 bg-homePageGray-100 flex flex-col items-center justify-between text-white">
      <section className="flex flex-col lg:flex-row w-full justify-around mb-4">
        <Image src={Logo} height={360} width={360} alt="Logo" />
        <div className="flex flex-col lg:items-start items-center gap-2 justify-center mt-16 lg:mt-0">
          <h3 className="mb-2 font-medium">Get in touch</h3>
          <div className="flex justify-center items-center">
            <MdOutlineEmail size={24} />
            <span className="ml-2">contact@skylinehometech.com</span>
          </div>
          <div className="flex justify-center items-center">
            <Phone />
            <span className="ml-2">8012144083</span>
          </div>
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
        <div className="flex flex-col items-center lg:items-start">
          <h3 className="font-medium mb-2">Location</h3>
          <div className="flex items-center">
            <CiLocationOn className="text-white w-6 h-6" />
            <span className="ml-2">Salt Lake Valley, Utah, USA</span>
          </div>
        </div>
      </section>
      <section className="flex justify-around w-full items-center flex-col lg-flex-row">
        <span className="text-white text-xs py-2">
          @ 2025 Skyline Home Technologies LLC. All rights reserved.
        </span>
        <div className="flex gap-4">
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
