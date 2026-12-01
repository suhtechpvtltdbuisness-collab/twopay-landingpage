import logo from "../assets/TwoPayLogo.png";

export default function Logo({ className = "h-12" }) {
  return (
    <a href="/" className="flex items-center" aria-label="TwoPay home">
      <img src={logo} alt="TwoPay Private Limited" className={`${className} w-auto`} />
    </a>
  );
}
