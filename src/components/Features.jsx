import { ShieldCheck, Zap, Headset, Star } from "lucide-react";

const FEATURES = [
  { icon: ShieldCheck, title: "Secure Payments", sub: "100% Safe", color: "text-brand-green", filled: true },
  { icon: Zap, title: "Instant Booking", sub: "In Seconds", color: "text-brand-green", filled: true },
  { icon: Headset, title: "24/7 Support", sub: "Always Here", color: "text-brand-green" },
  { icon: Star, title: "Best Prices", sub: "Guaranteed", color: "text-amber", filled: true },
];

export default function Features() {
  return (
    <section className="bg-[#eef4fb]">
      <div className="mx-auto max-w-7xl px-4 pb-0 pt-6 sm:px-8 sm:pt-8 lg:pb-4">
        <div className="grid grid-cols-2 gap-x-2 gap-y-5 rounded-2xl bg-white px-3 py-5 sm:px-4 sm:py-6 shadow-sm lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
          {FEATURES.map(({ icon: Icon, title, sub, color, filled }) => (
            <div key={title} className="flex items-center justify-start gap-2.5 pl-2 sm:justify-center sm:gap-3 sm:pl-0">
              <Icon
                className={`${color} h-7 w-7 shrink-0 sm:h-8 sm:w-8`}
                {...(filled ? { fill: "currentColor", stroke: "white" } : { strokeWidth: 2.5 })}
              />
              <div>
                <p className="text-sm font-bold text-navy">{title}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}