// Common heading used by every section — same style as the hero (navy + amber)
export default function SectionHeading({ label, title, highlight, sub, light = false, align = "center" }) {
    const center = align === "center";
    return (
      <div className={`mb-5 sm:mb-6 lg:mb-10 ${center ? "mx-auto max-w-3xl text-center" : ""}`}>
        {label && (
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              light ? "bg-white/10 text-amber" : "bg-amber/20 text-navy"
            }`}
          >
            {label}
          </span>
        )}
        <h2 className={`mt-3 text-2xl font-extrabold leading-tight sm:mt-4 sm:text-3xl md:text-4xl ${light ? "text-white" : "text-navy"}`}>
          {title} {highlight && <span className={light ? "text-amber" : "text-brand-orange"}>{highlight}</span>}
        </h2>
        <span className={`mt-3 block h-1.5 w-16 sm:mt-4 rounded-full bg-amber ${center ? "mx-auto" : ""}`} />
        {sub && <p className={`mt-3 text-sm sm:mt-5 sm:text-base md:text-lg ${light ? "text-white/80" : "text-slate-600"}`}>{sub}</p>}
      </div>
    );
  }