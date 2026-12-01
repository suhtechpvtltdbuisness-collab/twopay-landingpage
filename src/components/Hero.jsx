<<<<<<< HEAD
import { ArrowRight } from "lucide-react";

const HERO_BG = {
  backgroundImage:
    'url("/images/hero.jpg"), url("https://images.unsplash.com/photo-1695453463057-aa5d48d9e3d4?auto=format&fit=crop&w=1920&q=75"), linear-gradient(180deg, #123468 0%, #785a8c 35%, #fa9646 55%, #ffc86e 62%, #285082 63%, #0a2850 100%)',
  backgroundSize: "cover",
  backgroundPosition: "75% center",
  backgroundRepeat: "no-repeat",
};

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0" style={HERO_BG} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
        <div className="absolute inset-0 bg-navy/50 md:hidden" />

        <div className="relative mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-8 md:pb-44 md:pt-16">
          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Go further.
            <br />
            <span className="relative inline-block text-amber">
              Travel better.
              <span className="absolute -bottom-1 left-0 h-1.5 w-1/3 rounded-full bg-amber" />
            </span>
          </h1>
          <p className="mt-6 max-w-sm text-lg text-white/90">
            Book travel and take care of your bills and recharges — all in one place.
          </p>
          <a
            href="#destinations"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3 font-bold text-navy shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Explore Destinations <ArrowRight size={18} />
          </a>
=======
import { Bus, Plane, Receipt, ShieldCheck, Smartphone, Zap } from "lucide-react";

const HERO_SERVICES = [
  {
    icon: Plane,
    title: "Flight Booking",
    desc: "Domestic & international fares with instant PNR",
    accent: "text-[#f5b727]",
    bg: "bg-[#f5b727]/15",
  },
  {
    icon: Bus,
    title: "Bus Ticketing",
    desc: "Pan-India routes, live seat maps & e-tickets",
    accent: "text-[#4ade80]",
    bg: "bg-[#157a1c]/30",
  },
  {
    icon: Smartphone,
    title: "Mobile & DTH",
    desc: "Instant prepaid, postpaid & DTH plan top-ups",
    accent: "text-[#f5b727]",
    bg: "bg-[#f5b727]/15",
  },
  {
    icon: Receipt,
    title: "Utility Bill Pay",
    desc: "Electricity, broadband, FASTag & gas bills",
    accent: "text-[#4ade80]",
    bg: "bg-[#157a1c]/30",
  },
];

export default function Hero({ onOpenPortal }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#041833] via-[#062348] to-[#0b3568] pt-30 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#f5b727]/15 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#157a1c]/25 blur-3xl animate-float-slow-reverse"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="hero-enter inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-[#f5b727] mb-6 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
          <span>India&apos;s All-in-One Travel &amp; Utility Payments Platform</span>
        </div>

        <h1 className="hero-enter hero-enter-delay-1 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
          Go Further.{" "}
          <span className="text-[#f5b727]">Travel Better.</span>
        </h1>

        <p className="hero-enter hero-enter-delay-2 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Book domestic &amp; international flights, reserve pan-India bus
          tickets, and complete mobile, DTH &amp; utility bill payments — fast,
          secure, and built for both Customers and Retailers.
        </p>

        <div className="hero-enter hero-enter-delay-3 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3.5 mb-14">
          <button
            type="button"
            onClick={onOpenPortal}
            className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-[#157a1c] hover:bg-[#105e15] hover:-translate-y-0.5 shadow-lg shadow-[#157a1c]/30 transition-all"
          >
            <Plane size={18} className="text-[#f5b727]" />
            <span>Book Flights</span>
          </button>
          <button
            type="button"
            onClick={onOpenPortal}
            className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-white/12 hover:bg-white/20 border border-white/20 hover:-translate-y-0.5 transition-all"
          >
            <Bus size={18} className="text-[#4ade80]" />
            <span>Book Bus Tickets</span>
          </button>
          <button
            type="button"
            onClick={onOpenPortal}
            className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base text-[#062348] bg-[#f5b727] hover:bg-[#e5a514] hover:-translate-y-0.5 shadow-lg transition-all"
          >
            <Zap size={18} />
            <span>Recharge Now</span>
          </button>
        </div>

        <div className="hero-enter hero-enter-delay-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto text-left">
          {HERO_SERVICES.map(({ icon: Icon, title, desc, accent, bg }) => (
            <div
              key={title}
              className="group p-5 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#f5b727]/45 backdrop-blur-sm hover:-translate-y-1.5 transition-all duration-300"
            >
              <div
                className={`inline-flex p-2.5 rounded-xl ${bg} ${accent} group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 mb-3`}
              >
                <Icon size={22} />
              </div>
              <h2 className="font-bold text-sm sm:text-base text-white mb-1">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="hero-enter hero-enter-delay-4 mt-8 inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300">
          <ShieldCheck size={16} className="text-[#4ade80]" />
          <span>Encrypted Payment Gateway · Instant Confirmation · 24/7 Support</span>
>>>>>>> 5eabc6f (updates)
        </div>

        <svg
          className="absolute bottom-0 left-0 h-20 w-full md:h-28"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 96 C 260 120 520 118 780 100 C 1040 82 1260 40 1440 0 L1440 120 L0 120 Z" fill="#ffffff" />
          <path d="M0 78 C 140 96 260 104 380 104 C 260 112 120 112 0 106 Z" fill="#f7931e" />
        </svg>
      </div>
    </section>
  );
}