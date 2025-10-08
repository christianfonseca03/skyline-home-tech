import Link from "next/link";
import Image from "next/image";
import asset1 from "../../../public/assets/asset1.png";
import asset2 from "../../../public/assets/asset2.png";
import asset3 from "../../../public/assets/asset3.png";
import asset4 from "../../../public/assets/asset4.png";

export default function PayLater() {
  const text = `Wanting to get away from cable? We're here to help!`;
  const text2 = `Book a free "Cutting the Cord" consultation today`;
  return (
    <section className="bg-homePageGray-100 flex flex-col items-center justify-center py-8 lg:py-16 font-extralight">
      <div className="hidden md:flex md:flex-row items-center text-3xl mb-6">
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
        <p className="lg:mx-16 text-center mx-4">
          Schedule Your Service <span className="text-success">Now</span>
          <br />
          Pay <span className="text-success">Later</span> At the Appointment
        </p>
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
      <div className="md:hidden flex flex-col items-center text-2xl mb-6">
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
        <p className="text-center mx-2 mb-4">
          Schedule Your Service <span className="text-success">Now</span>
          <br />
          Pay <span className="text-success">Later</span> At the Appointment
        </p>
      </div>
      <div className="hidden md:flex md:flex-row items-center text-lg text-center">
        <div className="animate-float md:self-center" style={{ animationDelay: '1s' }}>
          <Image 
            src={asset3} 
            alt="Asset 3" 
            width={80} 
            height={80} 
            className="w-20 h-20" 
            priority
          />
        </div>
        <p className="mx-6">
          {text} <br /> {text2}
        </p>
        <div className="animate-float md:self-center" style={{ animationDelay: '1.5s' }}>
          <Image 
            src={asset4} 
            alt="Asset 4" 
            width={80} 
            height={80} 
            className="w-20 h-20" 
            priority
          />
        </div>
      </div>
      <div className="md:hidden flex flex-col items-center text-base">
        <p className="text-center mx-2 mb-4">
          {text} <br /> {text2}
        </p>
        <div className="flex justify-center gap-8 mb-4">
          <div className="animate-float" style={{ animationDelay: '1s' }}>
            <Image 
              src={asset3} 
              alt="Asset 3" 
              width={80} 
              height={80} 
              className="w-16 h-16" 
              priority
            />
          </div>
          <div className="animate-float" style={{ animationDelay: '1.5s' }}>
            <Image 
              src={asset4} 
              alt="Asset 4" 
              width={80} 
              height={80} 
              className="w-16 h-16" 
              priority
            />
          </div>
        </div>
      </div>
      
      <button
        role="button"
        className="btn btn-accent mt-6 rounded-full text-base"
      >
        <Link href={"/consultation"}>Consultation</Link>
      </button>
    </section>
  );
}
