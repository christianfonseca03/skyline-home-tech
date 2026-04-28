import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cpu,
  Home,
  MonitorPlay,
  ShieldCheck,
  Wifi,
} from "lucide-react";

export default function HomePageCategories() {
  const services = [
    {
      title: "Home Theater & TV",
      desc: "Immersive setup with stunning picture, sound, and seamless control.",
      icon: MonitorPlay,
      href: "/Home-theater",
    },
    {
      title: "Wi-Fi & Networking",
      desc: "Strong, reliable Wi-Fi that reaches every room and every device.",
      icon: Wifi,
      href: "/Home-Networking-Connectivity",
    },
    {
      title: "Smart Home",
      desc: "Automate lighting, comfort, shades, and more with smart technology.",
      icon: Home,
      href: "/Smart-Home",
    },
    {
      title: "Home Security",
      desc: "Protect what matters most with smart cameras, alarms, and monitoring.",
      icon: ShieldCheck,
      href: "/Home-Security",
    },
    {
      title: "Computers & Devices",
      desc: "Setup, repair, and support for computers, phones, and more.",
      icon: Cpu,
      href: "/Computer",
    },
    {
      title: "Business Tech Support",
      desc: "IT support and solutions that keep your business running smoothly.",
      icon: Building2,
      href: "/business",
    },
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-accent/90 text-xs tracking-[0.2em] uppercase text-center">
          Our Services
        </p>
        <h2 className="text-3xl lg:text-4xl font-semibold text-center mt-2">
          Complete tech solutions for every space.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4 mt-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group rounded-2xl border border-secondary/40 bg-base-100 p-5 hover:border-accent/70 transition-colors"
            >
              <div className="h-12 w-12 rounded-xl bg-secondary/40 ring-1 ring-accent/30 flex items-center justify-center">
                <service.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 font-semibold text-base-content">{service.title}</h3>
              <p className="mt-2 text-sm text-secondary-content/80">{service.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm text-accent">
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
