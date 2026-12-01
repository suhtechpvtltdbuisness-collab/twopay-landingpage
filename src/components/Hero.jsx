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

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 md:pb-28 md:pt-14 lg:pb-32">
          {/* Tagline */}
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-7xl">
            Travel smarter.
            <br />
            <span className="relative inline-block text-amber">
              Pay faster.
              <span className="absolute -bottom-1 left-0 h-1.5 w-1/3 rounded-full bg-amber" />
            </span>
          </h1>
          <p className="mt-4 max-w-md text-base sm:mt-6 text-white/90 sm:text-lg">
            Flights, buses, bills and recharges — one TwoPay account for every journey.
          </p>
          <a
            href="#destinations"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber px-7 sm:mt-8 py-3 font-bold text-navy shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Explore Destinations <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Neeche curve: navy dabbe ke BAHAR rakha hai taaki kinare par line na aaye */}
      <svg
        className="pointer-events-none absolute -bottom-1 left-0 block h-10 w-full sm:h-14 md:h-20 lg:h-24"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 96 C 260 120 520 118 780 100 C 1040 82 1260 40 1440 0 L1440 120 L0 120 Z" fill="#eef4fb" />
        <path d="M0 78 C 140 96 260 104 380 104 C 260 112 120 112 0 106 Z" fill="#f7931e" />
      </svg>
    </section>
  );
}