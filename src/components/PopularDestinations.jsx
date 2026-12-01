import { MapPin } from "lucide-react";

// Har card mein 3 layer hain (upar wali dikhegi):
// 1) public/images/ ki apni photo (agar hai)
// 2) online photo (Unsplash — free license, internet se load hoti hai)
// 3) colour (agar internet na ho)
const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=400&q=75`;

// Naya shehar jodna ho to bas yahan ek line aur jod dijiye
const DESTINATIONS = [
  {
    name: "Goa",
    image: "/images/goa.jpg",
    online: unsplash("photo-1695453463057-aa5d48d9e3d4"),
    fallback: "linear-gradient(180deg, #6ebef0, #3cb4c8 50%, #e6d2a0 70%, #c8aa78)",
  },
  {
    name: "Jaipur",
    image: "/images/jaipur.jpg",
    online: unsplash("photo-1524230699147-7e6f131d021e"),
    fallback: "linear-gradient(180deg, #78b4eb, #e69678 40%, #be5a46)",
  },
  {
    name: "Kerala",
    image: "/images/kerala.jpg",
    online: unsplash("photo-1729342654240-fa86e161037e"),
    fallback: "linear-gradient(180deg, #8cc8f0, #3c8c46 45%, #286e3c 70%, #325a50)",
  },
  {
    name: "Delhi",
    image: "/images/delhi.jpg",
    online: unsplash("photo-1662852742109-2c05a1274bf8"),
    fallback: "linear-gradient(180deg, #64aae6, #b4c8dc 60%, #c89664 75%, #6e8c50)",
  },
  {
    name: "Agra",
    image: "/images/agra.jpg",
    online: unsplash("photo-1690389373004-4e576329565d"),
    fallback: "linear-gradient(180deg, #c8b896, #e8dcc4 55%, #8a6a52)",
  },
  {
    name: "Mumbai",
    image: "/images/mumbai.jpg",
    online: unsplash("photo-1595658658481-d53d3f999875"),
    fallback: "linear-gradient(180deg, #3c8fd8, #9cc8ec 55%, #8a7a62)",
  },
  {
    name: "Varanasi",
    image: "/images/varanasi.jpg",
    online: unsplash("photo-1673419229354-284ca2e29e4c"),
    fallback: "linear-gradient(180deg, #e8a050, #b8692c 55%, #5a3418)",
  },
  {
    name: "Manali",
    image: "/images/manali.jpg",
    online: unsplash("photo-1677820915334-d7ceba1e844a"),
    fallback: "linear-gradient(180deg, #1e88d8, #f2f6fa 40%, #4a6a8a)",
  },
];

export default function PopularDestinations() {
  return (
    <section id="destinations" className="scroll-mt-24 bg-[#eef4fb]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-8 sm:pt-10">
        <h2 className="text-xl font-bold text-navy sm:text-2xl">Popular Destinations in India</h2>
        <span className="mb-5 mt-2 block h-1 w-14 rounded-full bg-amber" />

        {/* Mobile/tablet: 2 columns, laptop: 4 columns */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {DESTINATIONS.map((d) => (
            <div
              key={d.name}
              className="group relative aspect-[3/2] overflow-hidden rounded-xl shadow-md sm:aspect-[2/1] lg:aspect-[5/2]"
            >
              <div
                role="img"
                aria-label={d.name}
                className="h-full w-full bg-cover bg-center transition duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url("${d.image}"), url("${d.online}"), ${d.fallback}` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
              <span className="absolute bottom-2 left-2 flex items-center gap-1 text-sm font-bold text-white sm:bottom-3 sm:left-3 sm:gap-1.5 sm:text-base">
                <MapPin size={16} /> {d.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}