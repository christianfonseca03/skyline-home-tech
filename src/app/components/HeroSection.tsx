import Image from "next/image";
import heroImg from "../../../public/assets/herosectionphoto.png";

export default function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-5rem)] px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-10 mb-12 overflow-hidden">
      <div className="max-w-2xl lg:max-w-3xl">
        <h1 className="text-4xl lg:text-6xl xl:text-7xl leading-tight font-light text-base-content">
          <span className="block">Stop Fighting Your</span>
          <span className="block">Technology.</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-blue-400 to-violet-600">We&apos;ve Got It From Here.</span>
        </h1>
        <p className="mt-6 text-lg lg:text-xl text-secondary-content/80 max-w-xl">
          Whether it&apos;s a stubborn Wi-Fi network, a new home theater, or smart home upgrades — our expert technicians handle the hard stuff so you don&apos;t have to.
          <span className="ml-1"> </span>
          <span className="text-accent underline-offset-4">Fast, reliable support</span>
          <span> from your trusted local team.</span>
        </p>
      </div>
      <div className="w-full lg:w-[500px] xl:w-[560px]">
        <div className="relative overflow-hidden">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-t from-accent/40 via-accent/10 to-transparent blur-3xl opacity-70 -z-10 pointer-events-none"></div>
          <div className="absolute -top-6 -left-6 h-40 w-40 bg-accent/40 blur-2xl rounded-full opacity-60 -z-10 pointer-events-none"></div>
          <div className="absolute -top-6 -right-6 h-40 w-40 bg-violet-400/30 blur-2xl rounded-full opacity-50 -z-10 pointer-events-none"></div>
          <div className="relative rounded-2xl overflow-hidden bg-secondary/30 border border-secondary/40 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
            <Image src={heroImg} alt="Technicians installing home tech" className="w-full h-[380px] lg:h-[520px] object-cover" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
