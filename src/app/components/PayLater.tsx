import Link from "next/link";
import asset1 from "../../../public/assets/asset1.png";
import asset2 from "../../../public/assets/asset2.png";
import asset3 from "../../../public/assets/asset3.png";
import asset4 from "../../../public/assets/asset4.png";

export default function PayLater() {
  const text = `Wanting to get away from cable? We're here to help!`;
  const text2 = `Book a free "Cutting the Cord" consultation today`;
  return (
    <section className="bg-homePageGray-100 flex flex-col items-center justify-center py-8 lg:py-16 font-extralight">
      <div className="flex text-3xl mb-4">
        <img src={asset1.src} alt="Asset 1" className="w-16 h-16" />
        <p className="lg:mx-20 text-center mx-0">
          Schedule Your Service <span className="text-success">Now</span>
          <br />
          Pay <span className="text-success">Later</span> At the Appointment
        </p>
        <img src={asset2.src} alt="Asset 2" className="w-16 h-16" />
      </div>
      <div className="flex text-lg text-center">
        <img src={asset3.src} alt="Asset 3" className="w-16 h-16" />
        <p className="mx-6">
          {text} <br /> {text2}
        </p>
        <img src={asset4.src} alt="Asset 4" className="w-16 h-16" />
      </div>
      <button
        role="button"
        className="btn btn-accent mt-6 rounded-full text-base"
      >
        <Link href={"/membership"}>Consultation</Link>
      </button>
    </section>
  );
}
