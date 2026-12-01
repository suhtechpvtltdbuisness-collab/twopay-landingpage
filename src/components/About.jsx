import { ShieldCheck, Users, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Secure & Compliant", desc: "Built with industry-grade security protocols and regulatory compliance." },
  { icon: Zap, title: "High Performance Platform", desc: "Optimised for fast booking confirmations with reliable uptime and real-time fares." },
  { icon: Users, title: "Dual-Role Ecosystem", desc: "Designed for Retailers and Customers with seamless role-based access." },
];

<<<<<<< HEAD
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy py-20 md:py-24">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-20 w-72 -rotate-6 rounded-[50%] bg-brand-orange/90" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 md:grid-cols-2">
        <div>
          <SectionHeading
            light
            align="left"
            label="About TwoPay"
            title="Building the Future of"
            highlight="Digital Travel Infrastructure"
          />
          <p className="-mt-4 text-lg leading-relaxed text-white/80">
            We are a travel-tech solutions provider delivering secure, reliable flight and bus booking
            services. Our ecosystem empowers Retailers and Customers with seamless, compliant, and
            high-performance booking capabilities across India.
          </p>
        </div>

        <div className="grid gap-5">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-amber/60 hover:bg-white/10"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber text-navy">
                <Icon size={24} />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{desc}</p>
              </div>
            </div>
=======
function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="scroll-reveal group p-5 sm:p-6 rounded-2xl bg-[#f4f7fa] border border-slate-200/80 hover:border-[#157a1c]/40 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-2.5 rounded-xl bg-[#062348] text-[#f5b727] group-hover:scale-110 transition-transform duration-300 shrink-0">
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#062348] mb-1">
            {title}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 bg-white overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#f5b727]/20 text-[#062348] mb-4">
            About TwoPay
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062348] mb-6 leading-tight">
            Building the Future of{" "}
            <span className="text-[#157a1c]">Digital Travel Infrastructure</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
            We are a travel-tech solutions provider delivering secure, reliable
            flight and bus booking services. Our ecosystem empowers Retailers
            and Customers with seamless, compliant, and high-performance booking
            capabilities across India.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-[#157a1c] rounded-full" />
            <div className="w-6 h-1.5 bg-[#f5b727] rounded-full" />
          </div>
        </div>

        <div className="grid gap-4 sm:gap-5">
          {HIGHLIGHTS.map((item) => (
            <FeatureCard key={item.title} {...item} />
>>>>>>> 5eabc6f (updates)
          ))}
        </div>
      </div>
    </section>
  );
}