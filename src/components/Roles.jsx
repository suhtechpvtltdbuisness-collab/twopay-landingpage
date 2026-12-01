import { ArrowRight, Store, User } from "lucide-react";
import SectionHeading from "./SectionHeading";

const ROLES = [
  {
    title: "Retailer",
    desc: "Access flight and bus booking services with real-time fares, transparent commissions, and instant payout settlements.",
    icon: Store,
    href: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
    cta: "Become a Retailer",
  },
  {
    title: "Customer",
    desc: "Book flights and buses securely, receive instant e-tickets, and manage cancellations effortlessly from a single account.",
    icon: User,
    href: "https://customertwopay.in",
    cta: "Start Booking",
  },
];

export default function Roles() {
  return (
    <section className="bg-[#e1ebf7] py-6 sm:py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading label="Who it's for" title="Structured Access for" highlight="Every Role" />

        <div className="mx-auto grid max-w-5xl gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {ROLES.map(({ title, desc, icon: Icon, href, cta }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-6 lg:p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-4 grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-navy sm:mb-5 text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mb-2 text-lg font-bold sm:mb-3 sm:text-xl text-navy">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{desc}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 sm:mt-6 py-2.5 text-sm font-bold text-amber transition hover:bg-navy-light"
              >
                {cta} <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}