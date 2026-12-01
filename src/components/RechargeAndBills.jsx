import {
  ArrowRight,
  Car,
  Droplets,
  Flame,
  Smartphone,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";

const BILL_CATEGORIES = [
  {
    icon: Smartphone,
    title: "Mobile Recharge",
    desc: "Instant prepaid top-ups & postpaid bill payments for all major telecom operators.",
    accent: "text-[#157a1c]",
    bg: "bg-[#157a1c]/12",
  },
  {
    icon: Tv,
    title: "DTH Recharge",
    desc: "Quick DTH plan renewals and balance top-ups with real-time operator confirmation.",
    accent: "text-[#f5b727]",
    bg: "bg-[#f5b727]/15",
  },
  {
    icon: Zap,
    title: "Electricity Bills",
    desc: "Pay state and private electricity board bills securely with instant digital receipts.",
    accent: "text-[#f5b727]",
    bg: "bg-[#f5b727]/15",
  },
  {
    icon: Wifi,
    title: "Broadband & Landline",
    desc: "Seamless fiber, broadband, and landline bill settlements in a few clicks.",
    accent: "text-[#4ade80]",
    bg: "bg-[#157a1c]/20",
  },
  {
    icon: Car,
    title: "FASTag Recharge",
    desc: "Keep highway travel uninterrupted with instant FASTag wallet top-ups.",
    accent: "text-[#157a1c]",
    bg: "bg-[#157a1c]/12",
  },
  {
    icon: Droplets,
    title: "Water & Piped Gas",
    desc: "Convenient utility bill payments for municipal water and piped gas connections.",
    accent: "text-[#4ade80]",
    bg: "bg-[#157a1c]/20",
  },
];

export default function RechargeAndBills({ onRechargeClick }) {
  return (
    <section
      id="recharge"
      className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-br from-[#041833] via-[#062348] to-[#0b3568] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#f5b727]/12 blur-3xl animate-float-slow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#f5b727] mb-3">
              <Flame size={14} />
              <span>Instant Payments</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Recharge &amp;{" "}
              <span className="text-[#f5b727]">Pay Bills in Seconds</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mt-3">
              From mobile and DTH recharges to electricity, broadband, and
              FASTag utility bills — manage everyday payments alongside your
              travel bookings.
            </p>
          </div>

          <button
            type="button"
            onClick={onRechargeClick}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#f5b727] hover:bg-[#e5a514] hover:-translate-y-0.5 text-[#062348] font-bold text-sm sm:text-base shadow-lg transition-all shrink-0"
          >
            <span>Recharge Now</span>
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {BILL_CATEGORIES.map(({ icon: Icon, title, desc, accent, bg }) => (
            <div
              key={title}
              className="scroll-reveal group p-6 rounded-3xl bg-white/6 hover:bg-white/12 border border-white/12 hover:border-[#f5b727]/45 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`inline-flex p-3.5 rounded-2xl ${bg} ${accent} group-hover:scale-110 transition-transform duration-300 mb-4`}
              >
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
