import mnemonic from "../assets/bbps/b-mnemonic.svg";
import logo from "../assets/bbps/bharat-connect.svg";
import { CUSTOMER_PORTAL } from "../constants/companyInfo";

// Bharat Connect brand rules: the B mnemonic, with "Bill Payment" under it, is the clickable entry to
// bill payment and opens the page with every category. The horizontal logo is 83 x 30 px, on white.
export const CATEGORIES_URL = `${CUSTOMER_PORTAL}/recharge`;

export function BMnemonic({ className = "", compact = false }) {
  return (
    <a
      href={CATEGORIES_URL}
      aria-label="Bill Payment: see all Bharat Connect categories"
      className={`inline-flex flex-col items-center rounded-xl bg-white ${compact ? "gap-0.5 px-2.5 py-1" : "gap-1 px-3 py-2"} ${className}`}
    >
      <img src={mnemonic} alt="B" width={22} height={40} className={`${compact ? "h-7 w-4" : "h-10 w-[22px]"} object-contain`} />
      <span className={`${compact ? "text-[10px] leading-3" : "text-xs"} font-semibold whitespace-nowrap text-navy`}>Bill Payment</span>
    </a>
  );
}

export function BharatConnectLogo() {
  return <img src={logo} alt="Bharat Connect" width={83} height={30} className="h-[30px] w-[83px] shrink-0 bg-white object-contain" />;
}
