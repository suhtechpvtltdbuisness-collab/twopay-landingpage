import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PopularDestinations from "./components/PopularDestinations";
import Features from "./components/Features";
import Services from "./components/Services";
import RechargeAndBills from "./components/RechargeAndBills";
import About from "./components/About";
import Roles from "./components/Roles";
import RefundPolicy from "./components/RefundPolicy";
import Terms from "./components/Terms";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LoginModal, SignUpModal } from "./components/AuthModals";

export default function App() {
  const [authModal, setAuthModal] = useState(null);

  return (
<<<<<<< HEAD
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="grow">
        <Hero />
        <PopularDestinations />
        <Features />
        <Services />
=======
    <div className="min-h-screen flex flex-col bg-[#f4f7fa]">
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-0.75 z-50 bg-gradient-to-r from-[#157a1c] via-[#f5b727] to-[#4ade80] scroll-progress pointer-events-none"
      />
      <Navbar
        onOpenLogin={() => setAuthModal("login")}
        onOpenSignUp={() => setAuthModal("signup")}
      />
      <main className="grow">
        <Hero onOpenPortal={() => setAuthModal("login")} />
        <Services onOpenPortal={() => setAuthModal("login")} />
        <RechargeAndBills onRechargeClick={() => setAuthModal("login")} />
>>>>>>> 5eabc6f (updates)
        <About />
        <Roles />
        <RefundPolicy />
        <Terms />
        <Contact />
      </main>
      <Footer />

      <SignUpModal
        isShow={authModal === "signup"}
        onClose={() => setAuthModal(null)}
      />
      <LoginModal
        isOpen={authModal === "login"}
        onClose={() => setAuthModal(null)}
      />
    </div>
  );
}