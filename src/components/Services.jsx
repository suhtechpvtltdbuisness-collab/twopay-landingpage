<<<<<<< HEAD
import { Bus, Check, Plane } from "lucide-react";
import SectionHeading from "./SectionHeading";
=======
import { ArrowRight, Bus, Check, Plane, Receipt } from "lucide-react";
>>>>>>> 5eabc6f (updates)

const SERVICES = [
  {
    name: "Flight Booking",
    detailedInfo:
      "Domestic and international flight search, fare comparison, and instant booking powered by live multi-airline inventory with secure payment gateway support.",
    icon: Plane,
    tag: "Travel OTA",
    cta: "Book Flights",
    ctaStyle: "bg-[#157a1c] hover:bg-[#105e15] text-white",
    list: [
      "Real-time fare and seat inventory across major airlines",
      "Instant e-ticket and PNR generation on confirmation",
      "Automated cancellation, rescheduling, and refund workflows",
      "Real-time booking status and payment confirmation",
    ],
  },
  {
    name: "Bus Booking",
    detailedInfo:
      "Pan-India bus ticketing with live seat maps, wide operator coverage, and instant e-ticket delivery for retailers and customers alike.",
    icon: Bus,
    tag: "Travel OTA",
    cta: "Book Bus Tickets",
    ctaStyle: "bg-[#062348] hover:bg-[#0b3568] text-white",
    list: [
      "Live seat availability across a wide operator network",
      "Route, fare, and boarding-point details on one platform",
      "Instant e-ticket delivery via SMS, email, and app",
      "Transparent commission and settlement reporting",
    ],
  },
  {
    name: "Recharge & Bill Pay",
    detailedInfo:
      "Fast, reliable mobile recharge, DTH top-ups, and utility bill payments with instant confirmation and digital receipts.",
    icon: Receipt,
    tag: "Payments & Bills",
    cta: "Recharge Now",
    ctaStyle: "bg-[#f5b727] hover:bg-[#e5a514] text-[#062348]",
    list: [
      "Prepaid & postpaid mobile recharges across operators",
      "Instant DTH, FASTag, and broadband plan renewals",
      "Electricity, water, and piped gas utility bill payments",
      "Secure payment gateway with instant transaction status",
    ],
  },
];

function ServiceCard({ service, onAction }) {
  const Icon = service.icon;
  return (
<<<<<<< HEAD
    <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9">
      <div className="mb-5 flex items-center gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
          <Icon size={28} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy">{service.name}</h3>
          {service.tag && (
            <p className="mt-1 inline-block rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-[11px] font-bold uppercase text-brand-orange">
              {service.tag}
            </p>
          )}
=======
    <div className="scroll-reveal group bg-white border border-slate-200/90 hover:border-[#157a1c]/40 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 mb-5">
          <div className="bg-gradient-to-br from-[#062348] to-[#157a1c] text-white p-3.5 rounded-2xl shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shrink-0">
            <Icon size={26} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#062348]">{service.name}</h3>
            {service.tag && (
              <span className="inline-block py-0.5 px-2.5 text-[11px] uppercase tracking-wide font-bold text-[#157a1c] bg-[#157a1c]/10 rounded-full mt-1">
                {service.tag}
              </span>
            )}
          </div>
>>>>>>> 5eabc6f (updates)
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {service.detailedInfo}
        </p>

        {service.list && (
          <ul className="mt-5 pt-5 border-t border-slate-100 flex flex-col gap-3">
            {service.list.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 items-start text-sm text-slate-700"
              >
                <span className="mt-0.5 p-0.5 rounded-full bg-[#157a1c]/12 text-[#157a1c] shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

<<<<<<< HEAD
      <p className="text-slate-600">{service.detailedInfo}</p>

      <ul className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-6">
        {service.list.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-green text-white">
              <Check size={13} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
=======
      <button
        type="button"
        onClick={onAction}
        className={`mt-7 w-full py-3 px-5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${service.ctaStyle}`}
      >
        <span>{service.cta}</span>
        <ArrowRight size={16} />
      </button>
>>>>>>> 5eabc6f (updates)
    </div>
  );
}

export default function Services({ onOpenPortal }) {
  return (
<<<<<<< HEAD
    <section id="services" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="What we offer"
          title="Our"
          highlight="Services"
          sub="TwoPay delivers flight and bus booking as ready-to-use platform services, accessible to retailers and customers with fast, reliable payment gateway support."
        />
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {SERVICES.map((service) => (
            <ServiceCard key={service.name} service={service} />
=======
    <section
      id="services"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#f4f7fa] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#157a1c]/10 text-[#157a1c] mb-3">
            Platform Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062348] mb-4">
            Travel &amp; Payment{" "}
            <span className="text-[#157a1c]">Services</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
            Everything you need for flight booking, bus ticketing, mobile &amp;
            DTH recharge, and utility bill payments — unified on one fast,
            reliable platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.name}
              service={service}
              onAction={onOpenPortal}
            />
>>>>>>> 5eabc6f (updates)
          ))}
        </div>
      </div>
    </section>
  );
}