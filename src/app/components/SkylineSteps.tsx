import { CheckCircle2, User, ShoppingCart, Calendar } from "lucide-react";

export default function SkylineSteps() {
  const steps = [
    {
      title: "Seamless Installations",
      desc: "Home theaters, smart security, whole-home Wi-Fi & more",
    },
    {
      title: "Expert Setup & Continued Support",
      desc: "Help is always one call away.",
    },
    {
      title: "Local & Reliable",
      desc: "A 5-star Utah company that shows up when you need us",
    },
  ];

  return (
    <section className="relative py-20 px-6 flex flex-col items-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-[520px] w-[520px] rounded-full bg-gradient-to-b from-accent/10 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-5xl text-center">
        <h2 className="text-3xl lg:text-5xl font-light leading-relaxed text-base-content">
          <span>Technology That Works for You — </span>
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent via-blue-400 to-violet-600 py-2">Not Against You</span>
        </h2>
        <p className="mt-6 text-secondary-content/80 max-w-3xl mx-auto">
          We design, install, and support the technology that keeps your home connected — so you never have to fight with it again. Fast local service, done by trusted professionals.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 mt-14 w-full max-w-5xl">
        {steps.map((s) => (
          <div key={s.title} className="flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-secondary/40 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-accent" />
            </div>
            <h3 className="mt-6 font-medium text-base-content">{s.title}</h3>
            <p className="mt-2 text-secondary-content/80">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
