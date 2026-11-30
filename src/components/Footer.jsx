import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  "About Us",
  "Flights",
  "Bus Booking",
  "Bills & Utilities",
  "Contact Us",
  "Help Center",
  "Privacy Policy",
  "Terms & Conditions",
  "Refund Policy",
];

// Put your real profile URLs here
const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook", bg: "bg-[#1877f2]" },
  { icon: Instagram, href: "#", label: "Instagram", bg: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { icon: Youtube, href: "#", label: "YouTube", bg: "bg-[#ff0000]" },
  { icon: Linkedin, href: "#", label: "LinkedIn", bg: "bg-[#0a66c2]" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-6 sm:px-8 lg:flex-row">
        <div className="rounded-lg bg-white/5 px-3 py-2">
          <Logo light />
        </div>

        <nav className="flex flex-wrap justify-center gap-x-1 gap-y-2 text-xs lg:border-l lg:border-white/30 lg:pl-6">
          {LINKS.map((l, i) => (
            <span key={l} className="flex items-center">
              <a href="#" className="px-2 text-white/90 hover:text-amber">
                {l}
              </a>
              {i < LINKS.length - 1 && <span className="text-white/40">|</span>}
            </span>
          ))}
        </nav>

        <div className="flex gap-3 lg:ml-auto lg:border-l lg:border-white/30 lg:pl-6">
          {SOCIALS.map(({ icon: Icon, href, label, bg }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className={`grid h-9 w-9 place-items-center rounded-full ${bg} transition hover:scale-110`}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 py-3 text-center text-xs text-white/70">
        © {new Date().getFullYear()} TwoPay Private Limited. All Rights Reserved.
      </div>

      {/* Orange/green diagonal accent, bottom-right */}
      <div className="pointer-events-none absolute -bottom-6 -right-10 h-14 w-56 -rotate-12 bg-brand-orange" />
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-14 w-48 -rotate-12 bg-brand-green" />
    </footer>
  );
}