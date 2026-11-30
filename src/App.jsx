import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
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
