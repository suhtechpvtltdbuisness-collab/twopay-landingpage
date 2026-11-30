import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PopularDestinations from "./components/PopularDestinations";
import Features from "./components/Features";
import Services from "./components/Services";
import About from "./components/About";
import Roles from "./components/Roles";
import RefundPolicy from "./components/RefundPolicy";
import Terms from "./components/Terms";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e6f4ea]">
      <div className="grow">
        <Navbar />
        <Hero />
        <PopularDestinations />
        <Features />
        <Services />
        <About />
        <Roles />
        <RefundPolicy />
        <Terms />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}