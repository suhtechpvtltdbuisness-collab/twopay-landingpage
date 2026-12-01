import { Calendar, Clock4, Wallet } from "lucide-react";
import SectionHeading from "./SectionHeading";

const REFUND_CARDS = [
  {
    icon: Clock4,
    title: "Operator-Governed Policy",
    description:
      "Refund eligibility, amount, and timeline are determined by the airline or bus operator's own fare rules — not by TwoPay. These vary by fare type, class, and route.",
  },
  {
    icon: Calendar,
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
<<<<<<< HEAD
    <section id="refund" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="Policy"
          title="Refund &"
          highlight="Cancellation Policy"
          sub="Applies to all flight and bus bookings made through TwoPay. Final refund terms are governed by the respective airline or bus operator."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {REFUND_CARDS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-amber/20 text-navy">
                <Icon size={28} />
              </div>
              <h3 className="mb-2.5 mt-5 text-lg font-bold text-navy">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{description}</p>
=======
    <section
      id="refund"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#f4f7fa] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#157a1c]/10 text-[#157a1c] mb-3">
            Transparency First
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062348] mb-4">
            Refund &amp;{" "}
            <span className="text-[#157a1c]">Cancellation Policy</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
            Applies to all flight and bus bookings made through TwoPay. Final
            refund terms are governed by the respective airline or bus operator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REFUND_CARDS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="scroll-reveal group text-center p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-[#157a1c]/35 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="inline-flex p-3.5 rounded-2xl bg-[#157a1c]/10 text-[#157a1c] group-hover:scale-110 transition-transform duration-300">
                <Icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-[#062348] mt-4 mb-2.5">
                {title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {description}
              </p>
>>>>>>> 5eabc6f (updates)
            </div>
          ))}
        </div>

<<<<<<< HEAD
        <div className="mt-8 rounded-2xl bg-navy p-7 text-white md:p-9">
          <h3 className="text-lg font-bold text-amber">Key Points to Note</h3>
          <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {KEY_POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-white/85">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber" />
                {point}
=======
        <div className="scroll-reveal mt-8 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <h3 className="font-bold text-lg text-[#062348]">
            Key Points to Note
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-5">
            {KEY_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed"
              >
                <span className="inline-block w-2 h-2 bg-[#157a1c] rounded-full shrink-0 mt-2" />
                <span>{point}</span>
>>>>>>> 5eabc6f (updates)
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}