import { MapPin, ArrowRight } from "lucide-react";

// 1) public/images/ ki photo  2) online photo (Unsplash)  3) colour
const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=400&q=75`;

const DESTINATIONS = [
  { name: "Goa", image: "/images/goa.jpg", online: unsplash("photo-1695453463057-aa5d48d9e3d4"), fallback: "linear-gradient(180deg, #6ebef0, #3cb4c8 50%, #e6d2a0 70%, #c8aa78)" },
  { name: "Jaipur", image: "/images/jaipur.jpg", online: unsplash("photo-1524230699147-7e6f131d021e"), fallback: "linear-gradient(180deg, #78b4eb, #e69678 40%, #be5a46)" },
  { name: "Kerala", image: "/images/kerala.jpg", online: unsplash("photo-1729342654240-fa86e161037e"), fallback: "linear-gradient(180deg, #8cc8f0, #3c8c46 45%, #286e3c 70%, #325a50)" },
  { name: "Delhi", image: "/images/delhi.jpg", online: unsplash("photo-1662852742109-2c05a1274bf8"), fallback: "linear-gradient(180deg, #64aae6, #b4c8dc 60%, #c89664 75%, #6e8c50)" },
];

export default function PopularDestinations() {
  return (
    <section id="destinations" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-10 sm:px-8">
      <div className="mb-4 flex items-center gap-4">
        <h2 className="text-xl font-bold text-navy sm:text-2xl">Popular Destinations in India</h2>
        <span className="hidden h-px flex-1 bg-slate-300 sm:block" />
        <a
          href="#destinations"
          className="ml-auto flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"
        >
          View all destinations <ArrowRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {DESTINATIONS.map((d) => (
          <a
            key={d.name}
            href="#destinations"
            className="group relative aspect-[5/2] overflow-hidden rounded-xl shadow-md"
          >
            <div
              role="img"
              aria-label={d.name}
              className="h-full w-full bg-cover bg-center transition duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url("${d.image}"), url("${d.online}"), ${d.fallback}` }}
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