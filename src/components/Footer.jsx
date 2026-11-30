import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "../constants/companyInfo";

const QUICK_LINKS = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#refund", label: "Refund & Cancellation" },
  { href: "#terms", label: "Terms & Conditions" },
  {
    href: "https://admin.twopay.info",
    label: "Login Portal",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#e6f4ea] border-t border-[#2FA01C]/20 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-semibold text-[#1c3b22] mb-4">TwoPay</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Delivering secure, scalable, and reliable travel booking services
            for Retailers and Customers across India.
          </p>
          <div className="text-gray-600 leading-relaxed text-sm mt-2">
            <p>
              <b>CIN No:</b> {COMPANY_INFO.cin}
            </p>
            <p>
              <b>GST No:</b> {COMPANY_INFO.gst}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[#1c3b22] mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-gray-600">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hover:text-[#2FA01C] transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[#1c3b22] mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-[#2FA01C]" />
              {COMPANY_INFO.email}
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-[#2FA01C]" />
              {COMPANY_INFO.showPhoneNo}
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-[#2FA01C] shrink-0" />
              {COMPANY_INFO.address}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2FA01C]/10 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} TwoPay. All Rights Reserved.
      </div>
    </footer>
  );
}
