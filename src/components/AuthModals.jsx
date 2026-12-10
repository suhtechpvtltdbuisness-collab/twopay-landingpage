import { useEffect, useId, useState } from "react";
import { Store, User, ArrowRight } from "lucide-react";
import Modal from "./Modal";
import { CUSTOMER_PORTAL } from "../constants/companyInfo";

// 👉 Login aur Sign Up ke links — customer portal par. Badalna ho to CUSTOMER_PORTAL (companyInfo.js) badaliye.
const LINKS = {
  login: { retailer: `${CUSTOMER_PORTAL}/partner/login`, customer: `${CUSTOMER_PORTAL}/login` },
  signup: { retailer: `${CUSTOMER_PORTAL}/partner/signup`, customer: `${CUSTOMER_PORTAL}/login` },
};

const TEXT = {
  login: {
    title: "Welcome Back",
    subtitle: "Login to continue managing your services and transactions seamlessly.",
    retailer: "Login as Retailer",
    customer: "Login as Customer",
  },
  signup: {
    title: "Create your account",
    subtitle: "Sign up to access secure services, manage transactions, and grow with our platform.",
    retailer: "Sign Up as Retailer",
    customer: "Sign Up as Customer",
  },
};

// Ek hi popup — andar "Login" aur "Sign Up" ke do tab
export function LoginModal({ isOpen, onClose }) {
  const titleId = useId();
  const [tab, setTab] = useState("login");

  // Har baar popup khulne par "Login" tab se shuru ho
  useEffect(() => {
    if (isOpen) setTab("login");
  }, [isOpen]);

  const t = TEXT[tab];

  return (
    <Modal isShow={isOpen} onClose={onClose} titleId={titleId}>
      <div className="space-y-5 text-center">
        {/* Login | Sign Up tabs */}
        <div className="mx-auto grid max-w-xs grid-cols-2 rounded-full bg-white/10 p-1">
          {[
            ["login", "Login"],
            ["signup", "Sign Up"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full py-2 text-sm font-bold transition ${
                tab === id ? "bg-amber text-navy shadow" : "text-white/80 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div>
          <h2 id={titleId} className="text-2xl font-extrabold text-white">
            {t.title}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/70">{t.subtitle}</p>
          <span className="mx-auto mt-4 block h-1.5 w-14 rounded-full bg-amber" />
        </div>

        <div className="space-y-3">
          <a
            href={LINKS[tab].retailer}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber py-3.5 font-bold text-navy shadow-lg transition hover:brightness-95"
          >
            <Store size={18} /> {t.retailer} <ArrowRight size={16} />
          </a>
          <a
            href={LINKS[tab].customer}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-amber py-3 font-bold text-white transition hover:bg-amber hover:text-navy"
          >
            <User size={18} /> {t.customer} <ArrowRight size={16} />
          </a>
        </div>

        <p className="text-xs text-white/60">
          {tab === "login" ? "Don’t have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setTab(tab === "login" ? "signup" : "login")}
            className="font-bold text-amber hover:underline"
          >
            {tab === "login" ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </Modal>
  );
}

// Purane code ke liye (agar kahin SignUpModal use ho raha ho)
export function SignUpModal(props) {
  return <LoginModal isOpen={props.isShow} onClose={props.onClose} />;
}