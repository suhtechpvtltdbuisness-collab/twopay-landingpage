export default function Logo({ light = false }) {
    return (
      <a href="/" className="flex items-center gap-2" aria-label="TwoPay home">
        <span className="relative grid h-10 w-10 place-items-center rounded-full border-[3px] border-brand-green">
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-brand-orange" />
          <span className="text-lg font-extrabold text-brand-orange">₹</span>
        </span>
        <span className="leading-none">
          <span className={`block text-2xl font-extrabold tracking-wide ${light ? "text-white" : "text-brand-green"}`}>
            TWO<span className="text-brand-orange">PAY</span>
          </span>
          <span className={`mt-0.5 block text-[8px] font-semibold tracking-[0.2em] ${light ? "text-amber" : "text-brand-orange"}`}>
            PRIVATE LIMITED
          </span>
        </span>
      </a>
    );
  }