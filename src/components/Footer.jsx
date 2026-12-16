// Footer — saare links page ke sections par le jaate hain
import { Facebook, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { COMPANY_INFO } from "../constants/companyInfo";

const LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Contact Us", href: "#contact" },
  { label: "Help Center", href: "#contact" },
  { label: "Privacy Policy", href: "#terms" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Refund Policy", href: "#refund" },
];

// Quick links (same as twopay.info)
const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Refund & Cancellation", href: "#refund" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Login Portal", href: "https://admin.twopay.info", external: true },
];

// Apne asli social profile links yahan daaliye
const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook", bg: "bg-[#1877f2]" },
  { icon: Instagram, href: "#", label: "Instagram", bg: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { icon: Youtube, href: "#", label: "YouTube", bg: "bg-[#ff0000]" },
  { icon: Linkedin, href: "#", label: "LinkedIn", bg: "bg-[#0a66c2]" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Top: company info, quick links, contact */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-6 pt-8 sm:px-8 sm:pt-10 md:grid-cols-3 md:gap-10">
        <div>
          <Logo className="h-16" />
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Delivering secure, scalable, and reliable travel booking services for Retailers and
            Customers across India.
          </p>
          <div className="mt-4 space-y-1 text-xs text-white/60">
            <p>
              CIN No: <span className="text-white/85">{COMPANY_INFO.cin}</span>
            </p>
            <p>
              GST No: <span className="text-white/85">{COMPANY_INFO.gst}</span>
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-amber">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map(({ label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-white/75 transition hover:text-amber"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-amber">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-3 hover:text-amber">
                <Mail size={16} className="shrink-0 text-amber" /> {COMPANY_INFO.email}
              </a>
            </li>
            <li>
              <a href={`tel:${COMPANY_INFO.phoneNo}`} className="flex items-center gap-3 hover:text-amber">
                <Phone size={16} className="shrink-0 text-amber" /> {COMPANY_INFO.showPhoneNo}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-amber" />
              <address className="not-italic"><strong className="block">TWOPAY PRIVATE LIMITED</strong>{COMPANY_INFO.address}</address>
            </li>
          </ul>
        </div>
      </div>

      {/* Middle: logo | links | socials */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-6 sm:px-8 lg:flex-row">
          <div className="shrink-0">
            <Logo className="h-14" />
          </div>

          <nav className="flex flex-wrap justify-center gap-x-1 gap-y-2 text-[11px] lg:border-l lg:border-white/30 lg:pl-5 xl:text-xs">
            {LINKS.map(({ label, href }, i) => (
              <span key={label} className="flex items-center">
                <a href={href} className="whitespace-nowrap px-1.5 text-white/90 hover:text-amber">
                  {label}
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
      </div>

      <div className="border-t border-white/10 py-3 pb-12 text-center text-xs text-white/70 sm:pb-3">
        © {new Date().getFullYear()} TwoPay Private Limited. All Rights Reserved.
      </div>

      <div className="pointer-events-none absolute -bottom-6 -right-10 h-14 w-56 -rotate-12 bg-brand-orange" />
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-14 w-48 -rotate-12 bg-brand-green" />
    </footer>
  );
}