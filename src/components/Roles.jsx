import { Store, User } from "lucide-react";

const ROLES = [
  {
    title: "Retailer",
    desc: "Access flight and bus booking services with real-time fares, transparent commissions, and instant payout settlements.",
    icon: Store,
  },
  {
    title: "Customer",
    desc: "Book flights and buses securely, receive instant e-tickets, and manage cancellations effortlessly from a single account.",
    icon: User,
  },
];

export default function Roles() {
  return (
    <section className="relative py-28 bg-[#ffffff] overflow-hidden">
      <div className="absolute -bottom-30 -left-30 w-87.5 h-87.5 bg-[#2FA01C]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1c3b22] mb-16">
          <span className="text-[#FA9801]">Structured Access for </span>
          <span className="text-[#2FA01C]">Every Role</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {ROLES.map(({ title, desc, icon: Icon }) => (
            <div
              key={title}
              className="p-8 rounded-3xl bg-[#e6f4ea] shadow-[10px_10px_20px_#c9e7d1,-10px_-10px_20px_#ffffff] border border-[#2FA01C]/20 hover:scale-105 hover:shadow-[0_0_25px_rgba(47,160,28,0.3)] transition-all duration-300 text-center"
            >
              <div className="flex justify-center mb-6 text-[#2FA01C]">
                <Icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-[#1c3b22] mb-4">
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
