import { Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Utah from "../../../public/utah.png";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full pb-2 pt-12 bg-bgBlue-300 flex flex-col items-center justify-center">
      <div className="text-[#D9D9D9] flex justify-center items-center gap-6 pb-8">
        <FaTiktok size={24} />
        <FaInstagram size={24} />
        <FaFacebook size={24} />
      </div>
      <div className="text-[#D9D9D9] flex justify-center flex-col lg:flex-row items-center gap-4 pb-8">
        <div className="flex justify-center items-center">
          <MdOutlineEmail size={24} />
          <span className="ml-2">contact@skylinehometechnologies.com</span>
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
    </footer>
  );
}
