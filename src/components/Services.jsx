import { Bus, Check, Plane } from "lucide-react";
import SectionHeading from "./SectionHeading";

const SERVICES = [
  {
    name: "Flight Booking",
    detailedInfo:
      "Domestic and international flight search, fare comparison, and instant booking, powered by live multi-airline inventory, available directly on the TwoPay platform with secure payment gateway support.",
    icon: Plane,
    tag: "Platform Service",
    list: [
      "Real-time fare and seat inventory across major airlines",
      "Instant e-ticket and PNR generation on confirmation",
      "Secure payment gateway processing on every booking",
      "Automated cancellation, rescheduling, and refund workflows",
      "Real-time booking status and payment confirmation",
    ],
  },
  {
    name: "Bus Booking",
    detailedInfo:
      "Pan-India bus ticketing with live seat maps, wide operator coverage, and instant e-ticket delivery, available directly on the TwoPay platform for retailers and customers alike.",
    icon: Bus,
    tag: "Platform Service",
    list: [
      "Live seat availability across a wide operator network",
      "Route, fare, and boarding-point details on one platform",
      "Instant e-ticket delivery via SMS, email, and app",
      "Cancellation, rescheduling, and refund handling built in",
      "Transparent commission and settlement reporting",
    ],
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 lg:p-9">
      <div className="mb-5 flex items-center gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy sm:text-xl">{service.name}</h3>
          {service.tag && (
            <p className="mt-1 inline-block rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-[11px] font-bold uppercase text-brand-orange">
              {service.tag}
            </p>
          )}
        </div>
      </div>

      <p className="text-sm text-slate-600 sm:text-base">{service.detailedInfo}</p>

      <ul className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:mt-6 sm:pt-6">
        {service.list.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-green text-white">
              <Check size={13} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-[#eef4fb] py-6 sm:py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="What we offer"
          title="Our"
          highlight="Services"
          sub="TwoPay delivers flight and bus booking as ready-to-use platform services, accessible to retailers and customers with fast, reliable payment gateway support."
        />
        <div className="mx-auto grid max-w-5xl gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}