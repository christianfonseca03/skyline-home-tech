import { Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Utah from "../../../public/utah.png";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full pb-2 pt-12 bg-bgBlue-500 flex flex-col items-center justify-center">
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
  );
}
