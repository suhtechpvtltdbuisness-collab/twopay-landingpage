import { Bus, Check, Plane } from "lucide-react";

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
    <div className="border border-[#2FA01C]/20 hover:shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] hover:-translate-y-1 transition-all duration-400 px-5 md:px-10 py-9 rounded-3xl bg-[#e6f4ea]">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-[linear-gradient(135deg,#1c3b22,#2FA01C)] text-white p-3 rounded-2xl">
          <Icon size={30} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#1c3b22]">{service.name}</h3>
          {service.tag && (
            <p className="py-1 px-2.5 text-xs uppercase font-bold text-[#2FA01C] bg-[#2FA01C]/12 rounded-2xl mt-0.5">
              {service.tag}
            </p>
          )}
        </div>
      </div>

      <p className="text-base text-gray-600">{service.detailedInfo}</p>

      {service.list && (
        <ul className="mt-5 flex flex-col gap-3">
          {service.list.map((item) => (
            <li
              key={item}
              className="flex gap-1.5 items-start md:items-center text-sm text-gray-600"
            >
              <Check size={16} color="#2FA01C" className="mt-1 md:mt-0 shrink-0" />{" "}
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#FA9801] mb-5">
          Our Services
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto mb-20 text-center">
          TwoPay delivers flight and bus booking as ready-to-use platform
          services, accessible to retailers and customers with fast, reliable
          payment gateway support.
        </p>

        <div className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {SERVICES.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
