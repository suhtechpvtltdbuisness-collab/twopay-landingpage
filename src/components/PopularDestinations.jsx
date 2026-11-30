import { MapPin, ArrowRight } from "lucide-react";

// Put your photos in public/images/ (about 800×500)
const DESTINATIONS = [
  { name: "Goa", image: "/images/goa.jpg" },
  { name: "Jaipur", image: "/images/jaipur.jpg" },
  { name: "Kerala", image: "/images/kerala.jpg" },
  { name: "Delhi", image: "/images/delhi.jpg" },
];

export default function PopularDestinations() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-8">
      <div className="mb-4 flex items-center gap-4">
        <h2 className="text-xl font-bold text-navy sm:text-2xl">Popular Destinations in India</h2>
        <span className="hidden h-px flex-1 bg-slate-300 sm:block" />
        <a
          href="#"
          className="ml-auto flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"
        >
          View all destinations <ArrowRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {DESTINATIONS.map((d) => (
          <a
            key={d.name}
            href="#search"
            className="group relative aspect-[16/10] overflow-hidden rounded-xl shadow-md"
          >
            <img
              src={d.image}
              alt={d.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 font-bold text-white">
              <MapPin size={18} /> {d.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}