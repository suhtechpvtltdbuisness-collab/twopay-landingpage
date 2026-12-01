import { FileText, Lock, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const TERMS_CARDS = [
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance",
    desc: "All services operate under applicable travel and digital transaction regulations in India.",
  },
  {
    icon: Lock,
    title: "Data Security",
    desc: "User data and booking transactions are protected with industry-grade encryption and secure protocols.",
  },
  {
    icon: FileText,
    title: "Platform Usage Policy",
    desc: "Users must comply with operational guidelines, anti-fraud measures, and responsible usage standards.",
  },
];

export default function Terms() {
  return (
    <section id="terms" className="bg-[#e1ebf7] py-20 md:py-24">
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
          By accessing or using our platform, you agree to abide by our operational policies, booking terms, and refund
          &amp; cancellation policy. Continued usage constitutes acceptance of these terms.
        </p>
      </div>
    </section>
  );
}