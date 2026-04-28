import Image from "next/image";
import heroImg from "../../../public/assets/herosectionphoto.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] px-6 lg:px-12 mb-12 overflow-hidden flex items-center">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[78%] max-w-[1024px]">
        <Image
          src={heroImg}
          alt="Technicians installing home tech"
          className="h-full w-full object-cover object-center lg:object-right"
          quality={100}
          sizes="(min-width: 1024px) 1024px, 100vw"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,23,37,1)_0%,rgba(14,23,37,1)_34%,rgba(14,23,37,0.62)_50%,rgba(14,23,37,0.26)_64%,rgba(14,23,37,0.06)_78%,rgba(14,23,37,0)_90%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-base-100/8 to-transparent" />
      </div>

      <div className="relative z-10 max-w-2xl lg:max-w-3xl">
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
    </section>
  );
}
