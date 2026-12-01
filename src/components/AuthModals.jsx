import { useId } from "react";
import { Store, User } from "lucide-react";
import Modal from "./Modal";

const AUTH_MODALS = {
  signup: {
    title: "Sign Up to Continue",
    subtitle:
<<<<<<< HEAD
      "Create your account to access secure services, manage transactions, and grow with our platform.",
    // retailerHref: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
=======
      "Create your account to access secure travel booking services, manage transactions, and grow with our platform.",
    retailerHref: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
>>>>>>> 5eabc6f (updates)
    retailerLabel: "Sign Up as Retailer",
    // customerHref: "https://customertwopay.in",
    customerLabel: "Sign Up as Customer",
    footer: "It only takes a minute to get started.",
  },
  login: {
    title: "Welcome Back",
    subtitle:
<<<<<<< HEAD
      "Login to continue managing your services and transactions seamlessly.",
    // retailerHref: "https://admin.twopay.info",
=======
      "Login to continue managing your travel bookings, payouts, and transactions seamlessly.",
    retailerHref: "https://admin.twopay.info",
>>>>>>> 5eabc6f (updates)
    retailerLabel: "Login as Retailer",
    // customerHref: "https://customertwopay.in",
    customerLabel: "Login as Customer",
    footer: "Don’t have an account? Sign up in seconds.",
  },
};

function AuthModalContent({ config, titleId }) {
  return (
    <div className="text-center space-y-5">
      <div className="space-y-2 pt-1">
        <h2 id={titleId} className="text-2xl font-bold text-[#062348]">
          {config.title}
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
          {config.subtitle}
        </p>
      </div>

      <div className="border-t border-slate-200" />

      <div className="space-y-3">
        <a
          href={config.retailerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-xl text-white bg-[#157a1c] font-semibold hover:bg-[#105e15] shadow-sm transition-all"
        >
          <Store size={18} />
          <span>{config.retailerLabel}</span>
        </a>
        <a
          href={config.customerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-xl bg-[#f5b727] text-[#062348] font-semibold hover:bg-[#e5a514] shadow-sm transition-all"
        >
          <User size={18} />
          <span>{config.customerLabel}</span>
        </a>
      </div>

      <p className="text-xs text-slate-500 pt-1">{config.footer}</p>
    </div>
  );
}

export function SignUpModal({ isShow, onClose }) {
  const titleId = useId();
  return (
    <Modal isShow={isShow} onClose={onClose} titleId={titleId}>
      <AuthModalContent config={AUTH_MODALS.signup} titleId={titleId} />
    </Modal>
  );
}

export function LoginModal({ isOpen, onClose }) {
  const titleId = useId();
  return (
    <Modal isShow={isOpen} onClose={onClose} titleId={titleId}>
      <AuthModalContent config={AUTH_MODALS.login} titleId={titleId} />
    </Modal>
  );
}
