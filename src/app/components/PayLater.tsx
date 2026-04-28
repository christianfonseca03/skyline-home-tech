import Link from "next/link";
import { ArrowRight, CalendarCheck2, Phone } from "lucide-react";

export default function PayLater() {
  return (
    <section className="px-6 lg:px-12 py-14">
      <div className="mx-auto max-w-7xl relative overflow-hidden rounded-2xl border border-secondary/40 bg-transparent">
        <div className="relative z-10 p-5 lg:px-8 lg:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-4 lg:gap-5">
            <div className="h-14 w-14 rounded-full border border-accent/40 bg-transparent flex items-center justify-center shrink-0">
              <CalendarCheck2 className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-[2rem] font-semibold text-base-content leading-tight">
                Let&apos;s make your tech work better.
              </h2>
              <p className="mt-1 text-secondary-content/85 text-base">
                Book a free consultation and we&apos;ll handle the rest.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/consultation" className="btn btn-primary text-primary-content">
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:8012144083"
              className="btn btn-outline border-secondary/50 text-base-content hover:bg-secondary/20 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
