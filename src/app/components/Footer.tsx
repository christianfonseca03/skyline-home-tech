import { Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Logo from "../../../public/logoName.svg";
import Image from "next/image";
import Link from "next/link";
import { CiLocationOn } from "react-icons/ci";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-secondary/30 bg-homePageGray-100 px-4 pb-6 pt-12 text-white sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <section className="grid grid-cols-1 gap-8 text-center sm:text-left md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div className="flex flex-col items-center sm:items-start">
            <div className="relative h-16 w-56 sm:h-20 sm:w-72">
              <Image src={Logo} alt="Skyline Home Technologies" fill className="object-contain object-left" />
            </div>
            <p className="mt-3 max-w-xs text-sm text-secondary-content/80">
              Smart home solutions, professional installation, and support across Salt Lake Valley.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
              Get in touch
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:contact@skylinehometech.com"
                className="inline-flex items-center gap-2 text-sm text-secondary-content transition-colors hover:text-white sm:text-base"
              >
                <MdOutlineEmail size={22} />
                <span className="break-all">contact@skylinehometech.com</span>
              </a>
              <a
                href="tel:8012144083"
                className="inline-flex items-center gap-2 text-sm text-secondary-content transition-colors hover:text-white sm:text-base"
              >
                <Phone className="h-5 w-5" />
                <span>801 214 4083</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
              Location
            </h3>
            <div className="inline-flex items-center gap-2 text-sm text-secondary-content sm:text-base">
              <CiLocationOn className="h-6 w-6 flex-shrink-0 text-white" />
              <span>Salt Lake Valley, Utah, USA</span>
            </div>
            <div className="mt-5">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
                Follow us
              </h4>
              <div className="flex justify-center gap-3 sm:justify-start">
                <Link
                  href="https://www.tiktok.com/@skylinehometech?_t=8od0rORlq3T&_r=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skyline Home Technologies on TikTok"
                  className="rounded-lg border border-secondary/40 p-2 text-[#D9D9D9] transition-colors hover:border-accent/70 hover:text-white"
                >
                  <FaTiktok size={18} />
                </Link>
                <Link
                  href="https://www.instagram.com/skylinehometech?igsh=azN3emVvY2dvczVz&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skyline Home Technologies on Instagram"
                  className="rounded-lg border border-secondary/40 p-2 text-[#D9D9D9] transition-colors hover:border-accent/70 hover:text-white"
                >
                  <FaInstagram size={18} />
                </Link>
                <Link
                  href="https://www.facebook.com/profile.php?id=61563977696607&mibextid=LQQJ4d"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skyline Home Technologies on Facebook"
                  className="rounded-lg border border-secondary/40 p-2 text-[#D9D9D9] transition-colors hover:border-accent/70 hover:text-white"
                >
                  <FaFacebook size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-secondary/30 pt-4 sm:mt-10 sm:flex-row">
          <span className="text-center text-xs text-secondary-content/80 sm:text-left">
            © {currentYear} Skyline Home Technologies LLC. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:justify-end">
            <Link
              href="/PrivacyPolicy.pdf"
              target="_blank"
              className="text-secondary-content transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/TermsandServices.pdf"
              target="_blank"
              className="text-secondary-content transition-colors hover:text-white"
            >
              Terms and Conditions
            </Link>
          </div>
        </section>
      </div>
    </footer>
  );
}
