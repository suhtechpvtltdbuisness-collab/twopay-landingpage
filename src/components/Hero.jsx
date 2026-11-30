import SearchWidget from "./SearchWidget";

export default function Hero() {
  return (
    <section className="relative">
      {/* Background photo + dark-left overlay so the headline stays readable */}
      <div className="relative overflow-hidden bg-navy">
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-40 pt-12 sm:px-8 md:pb-48 md:pt-16">
          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Go further.
            <br />
            <span className="relative inline-block text-amber">
              Travel better.
              <span className="absolute -bottom-1 left-0 h-1.5 w-1/3 rounded-full bg-amber" />
            </span>
          </h1>
          <p className="mt-6 max-w-sm text-lg text-white/90">
            Book travel and take care of your bills and recharges — all in one
            place.
          </p>
        </div>

        {/* Orange swoosh at the bottom-left corner */}
        <div className="absolute -bottom-10 -left-10 h-24 w-72 -rotate-6 rounded-[50%] bg-brand-orange/90" />
      </div>

      {/* Search card overlaps the bottom of the hero */}
      <div id="search" className="relative z-10 mx-auto -mt-32 max-w-7xl scroll-mt-24 px-4 sm:px-8">
        <SearchWidget />
      </div>
    </section>
  );
}