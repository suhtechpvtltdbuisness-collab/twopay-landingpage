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
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-8">
        <div className="grid grid-cols-2 gap-y-6 rounded-2xl bg-white px-4 py-6 shadow-sm lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
          {FEATURES.map(({ icon: Icon, title, sub, color, filled }) => (
            <div key={title} className="flex items-center justify-center gap-3">
              <Icon
                size={34}
                className={`${color} shrink-0`}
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