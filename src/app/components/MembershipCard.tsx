import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function MembershipCard() {
  const benefits = [
    "Priority scheduling & faster response times",
    "Discounted service rates all year",
    "Personal on-call tech team",
    "Annual home tech checkup included",
  ];

  return (
    <section className="flex items-center justify-center py-16">
      <div className="relative w-full max-w-2xl px-8">
        <div className="absolute -inset-6 rounded-[2rem] bg-accent/20 blur-2xl -z-10" />
        <div className="absolute -inset-12 rounded-[2.5rem] bg-gradient-to-b from-accent/15 to-transparent blur-3xl -z-10" />
        <div className="rounded-2xl bg-base-100 border border-secondary/40 shadow-xl p-8">
          <h2 className="text-3xl font-light text-center">Membership</h2>
          <p className="mt-4 text-center text-secondary-content/80">
            Save up to 60% on your next service and get unlimited support!
          </p>
          <div className="mt-6 text-center">
            <span className="text-2xl">Only </span>
            <span className="text-4xl font-semibold text-white">$199</span>
            <span className="text-2xl font-semibold text-white">.<span className="text-xl">99</span></span>
            <span className="text-2xl"> per year!</span>
          </div>
          <ul className="mt-8 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 text-secondary-content/80">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link href="/membership" className="btn btn-accent w-full rounded-full text-base transition-colors hover:bg-accent hover:saturate-150 hover:brightness-110">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
