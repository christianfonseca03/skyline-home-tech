import Link from "next/link";
import { Building2, CheckCircle2, Home } from "lucide-react";

export default function MembershipCard() {
  const residentialBenefits = [
    "Priority scheduling and faster response",
    "Unlimited remote support",
    "Member discounts and preventive checkups",
    "Peace of mind for your home technology",
  ];

  const businessBenefits = [
    "Reliable support for teams and operations",
    "Network, devices and endpoint coverage",
    "Security and backup guidance",
    "Scalable plans for growing businesses",
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-accent/90 text-xs tracking-[0.2em] uppercase text-center mb-2">
          Membership
        </p>
        <h2 className="text-3xl lg:text-4xl font-semibold text-center mb-8">
          Reliable support that fits you
        </h2>

        <div className="grid xl:grid-cols-2 gap-4">
        <article className="rounded-3xl border border-accent/40 bg-gradient-to-br from-[#0a4d71]/70 to-[#0f1b34] p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent">Residential</p>
              <h2 className="text-3xl font-semibold mt-2">Membership</h2>
            </div>
            <div className="h-12 w-12 rounded-xl border border-accent/40 bg-base-100/20 flex items-center justify-center shrink-0">
              <Home className="h-6 w-6 text-accent" />
            </div>
          </div>
          <p className="mt-2 text-secondary-content/80">Peace of mind and proactive support for your home technology.</p>
          <ul className="mt-5 space-y-2 text-sm text-secondary-content/90">
            {residentialBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link href="/membership" className="btn btn-primary text-primary-content">
              Learn More
            </Link>
          </div>
        </article>

        <article className="rounded-3xl border border-secondary/50 bg-gradient-to-br from-[#1a2450]/80 to-[#0a1629] p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent">Business</p>
              <h2 className="text-3xl font-semibold mt-2">Tech Support</h2>
            </div>
            <div className="h-12 w-12 rounded-xl border border-accent/40 bg-base-100/20 flex items-center justify-center shrink-0">
              <Building2 className="h-6 w-6 text-accent" />
            </div>
          </div>
          <p className="mt-2 text-secondary-content/80">Reliable IT support for stable operations and growth.</p>
          <ul className="mt-5 space-y-2 text-sm text-secondary-content/90">
            {businessBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link href="/business" className="btn btn-outline border-accent/60 text-base-content hover:bg-accent/20">
              Explore Plans
            </Link>
          </div>
        </article>
        </div>
      </div>
    </section>
  );
}
