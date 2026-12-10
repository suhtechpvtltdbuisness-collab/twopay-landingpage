import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { LoginModal } from "./AuthModals";
import { BMnemonic } from "./BharatConnect";

// Ye links page ke sections par le jaate hain (same as twopay.info)
const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Refund Policy", href: "#refund" },
  { label: "Terms", href: "#terms" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Login dabane par popup khulta hai (andar Login aur Sign Up dono tab hain)
  const openLogin = () => {
    setOpen(false);
    setShowLogin(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-navy shadow-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-8 px-4 sm:px-8">
          <Logo className="h-14" />

          {/* Desktop links */}
          <nav className="ml-auto hidden items-center gap-8 lg:flex">
            {LINKS.map(({ label, href }) => (
              <a key={label} href={href} className="text-sm font-semibold text-white/90 transition hover:text-amber">
                {label}
              </a>
            ))}
          </nav>

          {/* Bharat Connect rule: the B mnemonic is the clickable entry to bill payment on every page */}
          <BMnemonic compact className="ml-auto shrink-0 lg:ml-0" />

          {/* Desktop button */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={openLogin}
              className="rounded-xl bg-amber px-6 py-2.5 text-sm font-bold text-navy shadow-lg transition hover:brightness-95"
            >
              Login
            </button>
          </div>

          {/* Mobile ☰ button */}
          <button
            type="button"
            className="text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="flex flex-col gap-1 border-t border-white/10 px-4 pb-4 lg:hidden">
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-semibold text-white hover:bg-white/10"
              >
                {label}
              </a>
            ))}
            <div className="mt-2">
              <button type="button" onClick={openLogin} className="w-full rounded-xl bg-amber py-2.5 font-bold text-navy">
                Login
              </button>
            </div>
          </nav>
        )}
      </header>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}