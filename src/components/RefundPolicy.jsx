import { Calendar, Clock4, Wallet } from "lucide-react";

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
    <section
      id="refund"
      className="relative py-32 text-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1c3b22] mb-5">
            <span className="text-[#FA9801]">Refund &amp; </span>
            <span className="text-[#2FA01C]">Cancellation Policy</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto mb-12 text-center">
            Applies to all flight and bus bookings made through TwoPay. Final
            refund terms are governed by the respective airline or bus operator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REFUND_CARDS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="text-center px-8 py-6 rounded-3xl shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] bg-white border border-[#2fa01c]/18 hover:shadow-[0_0_22px_rgba(47,160,28,0.2)] transition-shadow duration-300"
            >
              <span className="inline-block text-[#2FA01C]">
                <Icon size={30} />
              </span>
              <h3 className="text-base font-bold text-[#1c3b22] mt-4 mb-2.5">
                {title}
              </h3>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 px-8 py-6 rounded-3xl shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] bg-white border border-[#2fa01c]/18 hover:shadow-[0_0_22px_rgba(47,160,28,0.2)] transition-shadow duration-300">
          <h3 className="font-bold text-base text-[#1c3b22]">
            Key Points to Note
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-5">
            {KEY_POINTS.map((point) => (
              <li key={point} className="flex gap-2 text-sm text-gray-600">
                <span className="inline-block w-2 h-2 bg-[#2FA01C] rounded-full shrink-0 mt-2" />{" "}
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
