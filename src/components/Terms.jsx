import { FileText, Lock, ShieldCheck } from "lucide-react";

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

function TermCard({ icon: Icon, title, desc }) {
  return (
    <div className="p-8 rounded-3xl bg-[#e6f4ea] shadow-[10px_10px_20px_#c9e7d1,-10px_-10px_20px_#ffffff] border border-[#2FA01C]/20 hover:shadow-[0_0_25px_rgba(47,160,28,0.25)] transition-all duration-300 text-center">
      <div className="flex justify-center mb-6 text-[#2FA01C]">
        <Icon size={30} />
      </div>
      <h3 className="text-lg font-semibold text-[#1c3b22] mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

export default function Terms() {
  return (
    <section id="terms" className="relative py-32 bg-[#ffffff] overflow-hidden">
      <div className="absolute -top-30 -left-30 w-87.5 h-87.5 bg-[#2FA01C]/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1c3b22] mb-16">
          <span className="text-[#FA9801]">Compliance &amp;</span>{" "}
          <span className="text-[#2FA01C]">Terms of Service</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {TERMS_CARDS.map((card) => (
            <TermCard key={card.title} {...card} />
          ))}
        </div>

        <p className="mt-8 text-center text-gray-600 max-w-3xl mx-auto leading-relaxed">
          By accessing or using our platform, you agree to abide by our
          operational policies, booking terms, and refund &amp; cancellation
          policy. Continued usage constitutes acceptance of these terms.
        </p>
      </div>
    </section>
  );
}
