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
    <section id="terms" className="bg-[#e1ebf7] py-6 sm:py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading label="Trust" title="Compliance &" highlight="Terms of Service" />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {TERMS_CARDS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`${i === 2 ? "sm:col-span-2 lg:col-span-1 " : ""}group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-6 lg:p-8 transition hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="mx-auto mb-4 grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-navy sm:mb-5 text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-navy">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-relaxed sm:mt-6 lg:mt-8 sm:text-base text-slate-600">
          By accessing or using our platform, you agree to abide by our operational policies, booking terms, and refund
          &amp; cancellation policy. Continued usage constitutes acceptance of these terms.
        </p>
      </div>
    </section>
  );
}