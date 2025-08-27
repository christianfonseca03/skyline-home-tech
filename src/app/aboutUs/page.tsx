import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";

export default function AboutUs() {
  return (
    <>
      <Header />
      <main className="pt-20 bg-newBlue-100 min-h-screen w-full text-white">
        <div className="container mx-auto py-8 flex flex-col items-center justify-center">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:flex-1 space-y-6">
            <h1 className="text-5xl font-extralight text-center mb-8">
            About Us
          </h1>
              <p className=" leading-relaxed">
                At Skyline Home Technologies, we believe your home should work
                smarter, not harder. Based in Utah, we provide professional
                in-home technology installation and support tailored to your
                lifestyle. From setting up smart home systems and WiFi networks
                to installing home theaters and security solutions, our team
                makes modern technology simple, reliable, and easy to enjoy.
              </p>

              <p className=" leading-relaxed">
                Unlike big-box providers, we take pride in offering a
                personalized, local service with a focus on customer care. Every
                project is handled with attention to detail and clear
                communication, ensuring that your technology works the way you
                need it to. That's why our clients trust us with everything from
                quick troubleshooting to advanced installations behind walls and
                ceilings.
              </p>

              <p className=" leading-relaxed">
                With our membership program, homeowners gain access to exclusive
                service discounts, priority scheduling, and ongoing tech
                support—all designed to save money and bring peace of mind year
                after year.
              </p>

              <p className=" leading-relaxed">
                At Skyline Home Tech, we're not just setting up devices—we're
                building smarter, safer, and more connected homes for our
                community.
              </p>
            </div>
            <div className="w-full md:flex-1 flex flex-col items-center justify-center">
              <InstagramFeed />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
