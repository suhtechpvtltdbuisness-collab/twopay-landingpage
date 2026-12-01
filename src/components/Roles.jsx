import { ArrowRight, Store, User } from "lucide-react";
import SectionHeading from "./SectionHeading";

const ROLES = [
  {
    title: "Retailer",
    desc: "Access flight and bus booking services with real-time fares, transparent commissions, and instant payout settlements.",
    icon: Store,
    // href: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
    cta: "Become a Retailer",
  },
  {
    title: "Customer",
    desc: "Book flights and buses securely, receive instant e-tickets, and manage cancellations effortlessly from a single account.",
    icon: User,
    // href: "https://customertwopay.in",
    cta: "Start Booking",
  },
];

export default function Roles() {
  return (
    <section className="bg-[#eef3f9] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading label="Who it's for" title="Structured Access for" highlight="Every Role" />

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {ROLES.map(({ title, desc, icon: Icon, href, cta }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon size={30} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-navy">{title}</h3>
              <p className="leading-relaxed text-slate-600">{desc}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-amber transition hover:bg-navy-light"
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