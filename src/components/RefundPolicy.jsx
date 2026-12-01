import { CalendarX2, CircleCheck, ReceiptText, Wallet } from "lucide-react";
import SectionHeading from "./SectionHeading";

const REFUND_CARDS = [
  {
    icon: ReceiptText,
    title: "Operator-Governed Policy",
    description:
      "Refund eligibility, amount, and timeline are determined by the airline or bus operator's own fare rules — not by TwoPay. These vary by fare type, class, and route.",
  },
  {
    icon: CalendarX2,
    title: "Cancellation Requests",
    description:
      "Cancel in-app before the operator's cut-off window. Requests are processed per the fare rule visible at the time of booking and no further modification is possible once submitted.",
  },
  {
    icon: Wallet,
    title: "Refund Timeline",
    description:
      "Eligible refunds are returned to the original payment method after deduction of operator cancellation charges and applicable convenience fees. Timeline: typically 5–14 business days.",
  },
];

const KEY_POINTS = [
  "TwoPay is a booking facilitator; final refund approval and amount rest with the airline or bus operator.",
  "Non-refundable, partially refundable, and fully refundable fares differ by operator and are displayed at booking.",
  "No-shows and last-minute cancellations may attract higher charges or be non-refundable as per operator policy.",
  "Platform convenience fees and service charges, where applicable, are strictly non-refundable.",
  "Operator-initiated cancellations (route withdrawal, schedule change) follow that operator's own rebooking or refund policy.",
  "Refund status can be tracked anytime from your TwoPay account or by contacting our support team.",
];

export default function RefundPolicy() {
  return (
    <section id="refund" className="scroll-mt-24 bg-[#eef4fb] py-6 sm:py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="Policy"
          title="Refund &"
          highlight="Cancellation Policy"
          sub="Applies to all flight and bus bookings made through TwoPay. Final refund terms are governed by the respective airline or bus operator."
        />

        {/* Mobile: 1 column | Tablet: 2 columns | Laptop: 3 columns */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {REFUND_CARDS.map(({ icon: Icon, title, description }, i) => (
            <div
              key={title}
              className={`${
                i === 2 ? "sm:col-span-2 lg:col-span-1 " : ""
              }flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-6 lg:p-7`}
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-amber sm:h-14 sm:w-14">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mb-2 mt-4 text-base font-bold text-navy sm:mt-5 sm:text-lg">{title}</h3>
              <p className="max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-navy p-5 text-white sm:mt-6 sm:p-6 lg:p-9">
          <h3 className="text-base font-bold text-amber sm:text-lg">Key Points to Note</h3>
          <ul className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2 md:gap-x-8">
            {KEY_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber sm:h-5 sm:w-5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}