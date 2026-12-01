import { useId } from "react";
import Modal from "./Modal";

const AUTH_MODALS = {
  signup: {
    title: "Sign Up to Continue",
    subtitle:
      "Create your account to access secure services, manage transactions, and grow with our platform.",
    // retailerHref: "https://admin.twopay.info/Views/Accounts/Inquirytwopay",
    retailerLabel: "Sign Up as Retailer",
    // customerHref: "https://customertwopay.in",
    customerLabel: "Sign Up as Customer",
    footer: "It only takes a minute to get started.",
  },
  login: {
    title: "Welcome Back",
    subtitle:
      "Login to continue managing your services and transactions seamlessly.",
    // retailerHref: "https://admin.twopay.info",
    retailerLabel: "Login as Retailer",
    // customerHref: "https://customertwopay.in",
    customerLabel: "Login as Customer",
    footer: "Don’t have an account? Sign up in seconds.",
  },
};

function AuthModalContent({ config, titleId }) {
  return (
    <div className="text-center space-y-4">
      <h2 id={titleId} className="text-2xl font-bold text-gray-900">
        {config.title}
      </h2>
      <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
        {config.subtitle}
      </p>
      <div className="border-t border-gray-200 my-4" />
      <div className="space-y-3">
        <a
          href={config.retailerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-xl text-[#2FA01C] bg-[#e6f4ea] font-medium hover:bg-[#cef1ca] transition"
        >
          {config.retailerLabel}
        </a>
        <a
          href={config.customerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-xl bg-[#FA9801] text-white font-medium hover:bg-[#E58C00] transition"
        >
          {config.customerLabel}
        </a>
      </div>
      <p className="text-xs text-gray-500 pt-2">{config.footer}</p>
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
