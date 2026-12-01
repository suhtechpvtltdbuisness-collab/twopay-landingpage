import { ArrowRight, Store, User } from "lucide-react";
import SectionHeading from "./SectionHeading";

const ROLES = [
  {
    title: "Retailer",
    desc: "Access flight and bus booking services with real-time fares, transparent commissions, and instant payout settlements.",
    icon: Store,
<<<<<<< HEAD
    // href: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
    cta: "Become a Retailer",
=======
    accent: "text-[#f5b727]",
    badgeBg: "bg-[#f5b727]/15",
>>>>>>> 5eabc6f (updates)
  },
  {
    title: "Customer",
    desc: "Book flights and buses securely, receive instant e-tickets, and manage cancellations effortlessly from a single account.",
    icon: User,
<<<<<<< HEAD
    // href: "https://customertwopay.in",
    cta: "Start Booking",
=======
    accent: "text-[#4ade80]",
    badgeBg: "bg-[#157a1c]/30",
>>>>>>> 5eabc6f (updates)
  },
];

export default function Roles() {
  return (
<<<<<<< HEAD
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
=======
    <section
      id="roles"
      className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-br from-[#041833] via-[#062348] to-[#0b3568] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#157a1c]/20 blur-3xl animate-float-slow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#f5b727] mb-3">
            Built for Everyone
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Structured Access for{" "}
            <span className="text-[#f5b727]">Every Role</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {ROLES.map(({ title, desc, icon: Icon, accent, badgeBg }) => (
            <div
              key={title}
              className="scroll-reveal group p-7 sm:p-9 rounded-3xl bg-white/6 backdrop-blur-sm border border-white/12 hover:border-[#f5b727]/50 hover:bg-white/10 hover:-translate-y-1.5 transition-all duration-300 text-center"
            >
              <div
                className={`inline-flex p-4 rounded-2xl ${badgeBg} ${accent} group-hover:scale-110 transition-transform duration-300 mb-6`}
              >
                <Icon size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {title}
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base max-w-md mx-auto">
                {desc}
              </p>
>>>>>>> 5eabc6f (updates)
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}