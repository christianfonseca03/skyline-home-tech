import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import asset1 from "../../../public/assets/asset1.png";
import asset2 from "../../../public/assets/asset2.png";

export default function PayLater() {
  return (
    <section className="relative bg-homePageGray-100 flex flex-col items-center justify-center py-8 lg:py-16 font-extralight overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-radial from-newBlue-300/30 via-newBlue-300/0 to-transparent opacity-70" />
      <div className="hidden md:flex md:flex-row items-center text-4xl lg:text-5xl mb-3 md:mb-4 leading-relaxed">
        <div className="animate-float md:self-center">
          <Image 
            src={asset1} 
            alt="Asset 1" 
            width={80} 
            height={80} 
            className="w-20 h-20" 
            priority
          />
        </div>
        <h2 className="lg:mx-16 text-center mx-4 text-base-content">
          Talk to a Local Tech Pro Today
        </h2>
        <div className="animate-float md:self-center" style={{ animationDelay: '0.5s' }}>
          <Image 
            src={asset2} 
            alt="Asset 2" 
            width={80} 
            height={80} 
            className="w-20 h-20" 
            priority
          />
        </div>
      </div>
      <div className="md:hidden flex flex-col items-center text-3xl mb-3 leading-relaxed">
        <div className="flex justify-center gap-8 mb-4">
          <div className="animate-float">
            <Image 
              src={asset1} 
              alt="Asset 1" 
              width={80} 
              height={80} 
              className="w-16 h-16" 
              priority
            />
          </div>
          <div className="animate-float" style={{ animationDelay: '0.5s' }}>
            <Image 
              src={asset2} 
              alt="Asset 2" 
              width={80} 
              height={80} 
              className="w-16 h-16" 
              priority
            />
          </div>
        </div>
        <h2 className="text-center mx-2 mb-4 text-base-content">Talk to a Local Tech Pro Today</h2>
      </div>
      <div className="mt-3 md:mt-4 flex items-center gap-3 md:gap-4 relative z-20">
        <Link href={"/consultation"}>
          <button
            role="button"
            className="btn btn-accent rounded-full text-base px-6 transition-colors hover:bg-accent hover:saturate-150 hover:brightness-110"
          >
            Free Consultation
          </button>
        </Link>
        <a
          href="tel:8012144083"
          className="btn bg-buttonBlue-100/60 hover:bg-buttonBlue-100 rounded-full text-base px-6 flex items-center gap-2"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
      </div>
    </section>
  );
}
