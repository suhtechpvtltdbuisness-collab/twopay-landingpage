import { useState } from "react";
import TwoPayLogo from "../assets/TwoPayLogo.png";
import { LoginModal, SignUpModal } from "./AuthModals";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#refund", label: "Refund Policy" },
  { href: "#terms", label: "Terms" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#e6f4ea] px-8 py-4 flex justify-between items-center shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff]">
        <div className="flex items-center">
          <img
            src={TwoPayLogo}
            alt="TwoPay Logo"
            className="h-10 object-contain"
          />
        </div>

        <div className="space-x-8 hidden md:flex font-medium text-[#1c3b22]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-80 transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="px-6 py-2 rounded-xl font-semibold text-[#2FA01C] bg-[#e6f4ea] border border-[#2FA01C]/30 shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] hover:shadow-[0_0_20px_rgba(47,160,28,0.35)] transition-all duration-300"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
          <button
            type="button"
            className="px-6 py-2 rounded-xl font-semibold text-white bg-[#FA9801] shadow-[8px_8px_16px_#c9e7d1,-8px_-8px_16px_#ffffff] hover:shadow-[0_0_20px_rgba(250,152,1,0.35)] transition-all duration-300"
            onClick={() => setShowSignUp(true)}
          >
            Sign Up
          </button>
        </div>
      </nav>

      <SignUpModal isShow={showSignUp} onClose={() => setShowSignUp(false)} />
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}
