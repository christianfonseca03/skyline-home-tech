import { Building2, MapPin, MessageCircleMore, Star } from "lucide-react";

export default function HeroHighlights() {
  const items = [
    {
      title: "5-Star Rated",
      description: "Trusted by homeowners across Utah",
      icon: Star,
    },
    {
      title: "Local Utah Company",
      description: "Proudly serving our community",
      icon: MapPin,
    },
    {
      title: "Free Consultations",
      description: "Expert advice with no obligation",
      icon: MessageCircleMore,
    },
    {
      title: "Residential + Business",
      description: "Solutions for every space and budget",
      icon: Building2,
    },
  ];

  return (
    <section className="px-6 lg:px-12 -mt-12 relative z-20">
      <div className="mx-auto max-w-7xl rounded-2xl border border-secondary/40 bg-base-100/95 backdrop-blur shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => (
            <article
              key={item.title}
              className={`px-5 py-4 md:px-6 md:py-5 flex items-center justify-center gap-3.5 ${index !== items.length - 1 ? "xl:border-r xl:border-secondary/30" : ""} ${index % 2 === 0 ? "md:border-r md:border-secondary/30" : ""}`}
            >
              <item.icon className="h-5 w-5 text-accent shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-base-content">{item.title}</h3>
                <p className="text-sm text-secondary-content/80 mt-1">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
