import { FileText, Lock, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const TERMS_CARDS = [
  { icon: ShieldCheck, title: "Regulatory Compliance", desc: "All services operate under applicable travel and digital transaction regulations in India." },
  { icon: Lock, title: "Data Security", desc: "User data and booking transactions are protected with industry-grade encryption and secure protocols." },
  { icon: FileText, title: "Platform Usage Policy", desc: "Users must comply with operational guidelines, anti-fraud measures, and responsible usage standards." },
];

<<<<<<< HEAD
export default function Terms() {
  return (
    <section id="terms" className="bg-[#eef3f9] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading label="Trust" title="Compliance &" highlight="Terms of Service" />

        <div className="grid gap-6 md:grid-cols-3">
          {TERMS_CARDS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-xl bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon size={26} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-navy">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-slate-600">
          By accessing or using our platform, you agree to abide by our operational policies, booking
          terms, and refund &amp; cancellation policy. Continued usage constitutes acceptance of these terms.
=======
function TermCard({ icon: Icon, title, desc }) {
  return (
    <div className="scroll-reveal group p-6 sm:p-8 rounded-3xl bg-[#f4f7fa] border border-slate-200/90 hover:bg-white hover:border-[#062348]/25 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
      <div className="inline-flex p-3.5 rounded-2xl bg-[#062348] text-[#f5b727] group-hover:scale-110 transition-transform duration-300 mb-5">
        <Icon size={28} />
      </div>
      <h3 className="text-lg font-bold text-[#062348] mb-2.5">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

export default function Terms() {
  return (
    <section
      id="terms"
      className="relative py-20 sm:py-24 lg:py-28 bg-white overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#062348]/8 text-[#062348] mb-3">
            Legal &amp; Security
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062348]">
            Compliance &amp;{" "}
            <span className="text-[#157a1c]">Terms of Service</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TERMS_CARDS.map((card) => (
            <TermCard key={card.title} {...card} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
          By accessing or using our platform, you agree to abide by our
          operational policies, booking terms, and refund &amp; cancellation
          policy. Continued usage constitutes acceptance of these terms.
>>>>>>> 5eabc6f (updates)
        </p>
      </div>
    </section>
  );
}