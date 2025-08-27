import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";

export default function AboutUs() {
  const paragraph1 =
    "At Skyline Home Technologies, we believe your home should work smarter, not harder. Based in Utah, we provide professional in-home technology installation and support tailored to your lifestyle. From setting up smart home systems and WiFi networks to installing home theaters and security solutions, our team makes modern technology simple, reliable, and easy to enjoy.";

  const paragraph2 =
    "Unlike big-box providers, we take pride in offering a personalized, local service with a focus on customer care. Every project is handled with attention to detail and clear communication, ensuring that your technology works the way you need it to. That's why our clients trust us with everything from quick troubleshooting to advanced installations behind walls and ceilings.";

  const paragraph3 =
    "With our membership program, homeowners gain access to exclusive service discounts, priority scheduling, and ongoing tech support—all designed to save money and bring peace of mind year after year.";

  const paragraph4 =
    "At Skyline Home Tech, we're not just setting up devices—we're building smarter, safer, and more connected homes for our community.";

  return (
    <>
      <Header />
      <main className="pt-20 bg-newBlue-100 min-h-screen w-full text-white">
        <div className="container mx-auto py-8 px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-start max-w-7xl mx-auto">
            {/* Text Content - Smaller on desktop to give more space to Instagram */}
            <div className="w-full lg:w-3/5 space-y-6">
              <h1 className="text-5xl font-extralight text-center mb-12">
                About Us
              </h1>
              <p className="text-lg leading-relaxed">{paragraph1}</p>
              <p className="text-lg leading-relaxed">{paragraph2}</p>
              <p className="text-lg leading-relaxed">{paragraph3}</p>
              <p className="text-lg leading-relaxed">{paragraph4}</p>
            </div>

            {/* Instagram Feed - Larger on desktop */}
            <div className="w-full lg:w-3/5 flex justify-center">
              <InstagramFeed />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
