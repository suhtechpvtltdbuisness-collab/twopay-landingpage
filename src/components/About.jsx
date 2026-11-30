import { ShieldCheck, Users, Zap } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Secure & Compliant",
    desc: "Built with industry-grade security protocols and regulatory compliance.",
  },
  {
    icon: Zap,
    title: "High Performance Platform",
    desc: "Optimised for fast booking confirmations with reliable uptime and real-time fares.",
  },
  {
    icon: Users,
    title: "Dual-Role Ecosystem",
    desc: "Designed for Retailers and Customers with seamless role-based access.",
  },
];

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="p-6 rounded-2xl bg-[#e6f4ea] shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] border border-[#2FA01C]/20 hover:shadow-[0_0_20px_rgba(47,160,28,0.25)] transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="text-[#2FA01C] mt-1">
          <Icon size={28} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#1c3b22] mb-1">{title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-[#FFFFFF] overflow-hidden">
      <div className="absolute -top-30 -right-30 w-87.5 h-87.5 bg-[#2FA01C]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1c3b22] mb-6 leading-tight">
            <span className="text-[#FA9801]">Building the Future of </span>
            <span className="text-[#2FA01C]">Digital Travel Infrastructure</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            We are a travel-tech solutions provider delivering secure, reliable
            flight and bus booking services. Our ecosystem empowers Retailers
            and Customers with seamless, compliant, and high-performance booking
            capabilities across India.
          </p>
          <div className="w-20 h-1 bg-[#2FA01C] rounded-full" />
        </div>

        <div className="grid gap-6">
          {HIGHLIGHTS.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
