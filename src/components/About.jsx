import { ShieldCheck, Users, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Secure & Compliant", desc: "Built with industry-grade security protocols and regulatory compliance." },
  { icon: Zap, title: "High Performance Platform", desc: "Optimised for fast booking confirmations with reliable uptime and real-time fares." },
  { icon: Users, title: "Dual-Role Ecosystem", desc: "Designed for Retailers and Customers with seamless role-based access." },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy py-6 sm:py-8 lg:py-16">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-20 w-72 -rotate-6 rounded-[50%] bg-brand-orange/90" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-8 md:grid-cols-2 md:gap-8 lg:gap-12">
        <div>
          <SectionHeading
            light
            align="left"
            label="About TwoPay"
            title="TwoPay – Your Journey,"
            highlight="Simplified."
          />
          <p className="-mt-2 text-base leading-relaxed sm:text-lg text-white/80">
            TwoPay is an innovative online travel booking platform designed to serve both B2B and B2C
            customers. From domestic and international flights to hotels, buses, railway bookings and
            holiday packages, TwoPay aims to deliver seamless, secure and affordable travel solutions
            through a single digital platform.
          </p>
          <p className="mt-4 text-base leading-relaxed sm:text-lg text-white/80">
            Our mission is to empower travellers, travel agents and business partners with smart
            technology, competitive pricing and convenient booking experiences.
          </p>
        </div>

        <div className="grid gap-3 sm:gap-4 lg:gap-5">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-6 transition hover:border-amber/60 hover:bg-white/10"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-amber text-navy">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}