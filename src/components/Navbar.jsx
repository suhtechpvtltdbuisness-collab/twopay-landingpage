<<<<<<< HEAD
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { LoginModal, SignUpModal } from "./AuthModals";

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
  const [showSignUp, setShowSignUp] = useState(false);

  const openLogin = () => {
    setOpen(false);
    setShowLogin(true);
  };
  const openSignUp = () => {
    setOpen(false);
    setShowSignUp(true);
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

          {/* Desktop buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={openLogin}
              className="rounded-xl border-2 border-amber px-5 py-2 text-sm font-bold text-white transition hover:bg-amber hover:text-navy"
            >
              Login
            </button>
            <button
              type="button"
              onClick={openSignUp}
              className="rounded-xl bg-amber px-5 py-2.5 text-sm font-bold text-navy shadow-lg transition hover:brightness-95"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile ☰ button */}
          <button
            type="button"
            className="ml-auto text-white lg:hidden"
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
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button type="button" onClick={openLogin} className="rounded-xl border-2 border-amber py-2 font-bold text-white">
                Login
              </button>
              <button type="button" onClick={openSignUp} className="rounded-xl bg-amber py-2 font-bold text-navy">
                Sign Up
              </button>
            </div>
          </nav>
        )}
      </header>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <SignUpModal isShow={showSignUp} onClose={() => setShowSignUp(false)} />
=======
import { useEffect, useRef, useState } from "react";
import { Menu, User, X } from "lucide-react";
import TwoPayLogo from "../assets/TwoPayLogo.png";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#recharge", label: "Recharge & Bills" },
  { href: "#about", label: "Benefits" },
  { href: "#roles", label: "Roles" },
  { href: "#contact", label: "Support" },
];

export default function Navbar({ onOpenLogin, onOpenSignUp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    if (mobileMenuOpen && !drawer.open) {
      drawer.showModal();
    } else if (!mobileMenuOpen && drawer.open) {
      drawer.close();
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const handleClose = () => setMobileMenuOpen(false);
    drawer.addEventListener("close", handleClose);
    return () => drawer.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = drawer.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        drawer.close();
      }
      pressedOutside = false;
    };

    drawer.addEventListener("pointerdown", handlePointerDown);
    drawer.addEventListener("pointerup", handlePointerUp);
    return () => {
      drawer.removeEventListener("pointerdown", handlePointerDown);
      drawer.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 bg-[#062348]/95 backdrop-blur-md border-b border-white/10">
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex justify-between items-center gap-4"
        >
          <a href="#" className="flex items-center shrink-0">
            <img
              src={TwoPayLogo}
              alt="TwoPay Logo"
              className="h-9 sm:h-10 object-contain"
            />
          </a>

          <div className="hidden lg:flex items-center gap-7 font-medium text-sm text-slate-200">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#f5b727] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSignUp}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#157a1c] hover:bg-[#105e15] border border-white/10 transition-all"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-bold text-[#062348] bg-[#f5b727] hover:bg-[#e5a514] shadow-md transition-all"
            >
              <User size={16} />
              <span>Login</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      <dialog
        ref={drawerRef}
        closedby="any"
        aria-label="Mobile navigation"
        className="m-0 ml-auto h-full max-h-none w-80 max-w-[85vw] bg-[#062348] text-white p-6 shadow-2xl border-l border-white/10"
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <img
                src={TwoPayLogo}
                alt="TwoPay Logo"
                className="h-8 object-contain"
              />
              <button
                type="button"
                autofocus
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <ul className="mt-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-white/10 hover:text-[#f5b727] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-3 rounded-xl font-bold text-[#062348] bg-[#f5b727] hover:bg-[#e5a514] transition-colors"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSignUp();
              }}
              className="w-full py-3 rounded-xl font-semibold text-white bg-[#157a1c] hover:bg-[#105e15] transition-colors"
            >
              Sign Up
            </button>
          </div>
        </div>
      </dialog>
>>>>>>> 5eabc6f (updates)
    </>
  );
}