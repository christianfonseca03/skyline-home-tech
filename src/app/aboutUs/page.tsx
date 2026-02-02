import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import Footer from "../components/Footer";
import { ArrowRight, Wrench, Home, Shield, Headphones } from "lucide-react";
import Link from "next/link";

export default function AboutUs() {
  const paragraph1 =
    "At Skyline Home Technologies, we believe your home should work smarter, not harder. Based in Utah, we provide professional in-home technology installation and support tailored to your lifestyle. From setting up smart home systems and WiFi networks to installing home theaters and security solutions, our team makes modern technology simple, reliable, and easy to enjoy.";

  const paragraph2 =
    "Unlike big-box providers, we take pride in offering a personalized, local service with a focus on customer care. Every project is handled with attention to detail and clear communication, ensuring that your technology works the way you need it to. That's why our clients trust us with everything from quick troubleshooting to advanced installations behind walls and ceilings.";

  const paragraph3 =
    "With our membership program, homeowners gain access to exclusive service discounts, priority scheduling, and ongoing tech support—all designed to save money and bring peace of mind year after year.";

  const paragraph4 =
    "At Skyline Home Tech, we're not just setting up devices—we're building smarter, safer, and more connected homes for our community.";

  const features = [
    {
      title: "Professional Installation",
      description: "Expert technicians for all your home technology needs",
      icon: <Wrench className="h-6 w-6 text-success" />,
    },
    {
      title: "Smart Home Systems",
      description: "Seamless integration of smart devices for modern living",
      icon: <Home className="h-6 w-6 text-success" />,
    },
    {
      title: "Home Security",
      description: "Advanced security solutions to protect what matters most",
      icon: <Shield className="h-6 w-6 text-success" />,
    },
    {
      title: "Ongoing Support",
      description: "Continuous assistance to keep your technology running smoothly",
      icon: <Headphones className="h-6 w-6 text-success" />,
    },
  ];

  return (
    <>
      <Header />
      <main className="relative pt-20 bg-homePageGray-100 min-h-screen w-full text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-radial from-accent/20 via-transparent to-transparent opacity-70" />
        <div className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-6xl font-extralight mb-6 animate-fade-in">
                About <span className="text-info font-normal">Us</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                Building smarter, safer, and more connected homes for our Utah community
              </p>
              <div className="h-1 w-24 bg-info mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto py-12 px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-start max-w-7xl mx-auto"> 
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="bg-secondary/30 p-8 rounded-2xl shadow-lg border border-secondary/30 transition-all duration-300">
                <h3 className="text-xl font-medium mb-4 text-info">Our Mission</h3>
                <p className="text-lg leading-relaxed">{paragraph1}</p>
              </div>
              
              <div className="bg-secondary/30 p-8 rounded-2xl shadow-lg border border-secondary/30 transition-all duration-300">
                <h3 className="text-xl font-medium mb-4 text-info">Our Approach</h3>
                <p className="text-lg leading-relaxed">{paragraph2}</p>
              </div>
              
              <div className="bg-secondary/30 p-8 rounded-2xl shadow-lg border border-secondary/30 transition-all duration-300">
                <h3 className="text-xl font-medium mb-4 text-info">Membership Benefits</h3>
                <p className="text-lg leading-relaxed">{paragraph3}</p>
              </div>
              
              <div className="bg-secondary/30 p-8 rounded-2xl shadow-lg border border-secondary/30 transition-all duration-300">
                <h3 className="text-xl font-medium mb-4 text-info">Our Vision</h3>
                <p className="text-lg leading-relaxed">{paragraph4}</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-12">
              <div className="bg-secondary/30 p-6 rounded-2xl shadow-lg border border-secondary/30">
                <h2 className="text-2xl font-light mb-6 text-center">
                  Follow Our <span className="text-info font-semibold drop-shadow-md">Journey</span>
                </h2>
                <InstagramFeed />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="bg-secondary/30 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center border border-secondary/30"
                  >
                    <div className="flex items-center justify-center h-12 w-12 mb-4 bg-secondary/40 p-2 rounded-full">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-medium mb-2 text-info">{feature.title}</h3>
                    <p className="text-gray-300 text-center">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center py-12">
            <Link href="/membership" className="inline-flex items-center justify-center gap-2 bg-info text-white rounded-full px-8 py-3 text-lg font-medium group shadow hover:brightness-110 hover:saturate-125">
              Join Our Membership
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
