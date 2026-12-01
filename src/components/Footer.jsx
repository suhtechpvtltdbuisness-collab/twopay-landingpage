<<<<<<< HEAD
// Footer — saare links page ke sections par le jaate hain
import { Facebook, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
=======
import { Mail, MapPin, Phone } from "lucide-react";
import TwoPayLogo from "../assets/TwoPayLogo.png";
>>>>>>> 5eabc6f (updates)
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
<<<<<<< HEAD
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Top: company info, quick links, contact */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-14 sm:px-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-extrabold">
            Two<span className="text-amber">Pay</span>
          </h3>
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
=======
    <footer className="bg-[#041833] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <img
            src={TwoPayLogo}
            alt="TwoPay Logo"
            className="h-9 object-contain mb-4"
          />
          <p className="text-slate-400 leading-relaxed text-sm">
            Delivering secure, scalable, and reliable travel booking services
            for Retailers and Customers across India.
          </p>
          <div className="text-slate-400 leading-relaxed text-xs mt-4 space-y-1">
            <p>
              <span className="font-semibold text-slate-200">CIN No:</span>{" "}
              {COMPANY_INFO.cin}
            </p>
            <p>
              <span className="font-semibold text-slate-200">GST No:</span>{" "}
              {COMPANY_INFO.gst}
>>>>>>> 5eabc6f (updates)
            </p>
          </div>
        </div>

        <div>
<<<<<<< HEAD
          <h4 className="font-bold text-amber">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map(({ label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-white/75 transition hover:text-amber"
=======
          <h4 className="text-base font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hover:text-[#f5b727] transition-colors"
>>>>>>> 5eabc6f (updates)
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

<<<<<<< HEAD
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
              <MapPin size={16} className="mt-0.5 shrink-0 text-amber" /> {COMPANY_INFO.address}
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
=======
        <div className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-base font-bold text-white mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-slate-400">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-3 hover:text-[#f5b727] transition-colors"
            >
              <Mail size={16} className="text-[#f5b727] shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a
              href={`tel:${COMPANY_INFO.phoneNo}`}
              className="flex items-center gap-3 hover:text-[#f5b727] transition-colors"
            >
              <Phone size={16} className="text-[#f5b727] shrink-0" />
              <span>{COMPANY_INFO.showPhoneNo}</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#f5b727] shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </div>
>>>>>>> 5eabc6f (updates)
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <div className="border-t border-white/10 py-3 pb-12 text-center text-xs text-white/70 sm:pb-3">
        © {new Date().getFullYear()} TwoPay Private Limited. All Rights Reserved.
=======
      <div className="border-t border-white/10 py-6 px-4 text-center text-xs sm:text-sm text-slate-400">
        © {new Date().getFullYear()} TwoPay. All Rights Reserved.
>>>>>>> 5eabc6f (updates)
      </div>

      <div className="pointer-events-none absolute -bottom-6 -right-10 h-14 w-56 -rotate-12 bg-brand-orange" />
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-14 w-48 -rotate-12 bg-brand-green" />
    </footer>
  );
}