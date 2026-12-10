import { useState } from "react";
import {
  Plane,
  Bus,
  FileText,
  MapPin,
  CalendarDays,
  User,
  ArrowLeftRight,
  Smartphone,
  Tv,
  Zap,
  Flame,
  Droplet,
  Wifi,
  ChevronDown,
} from "lucide-react";
import { BMnemonic, BharatConnectLogo, CATEGORIES_URL } from "./BharatConnect";

const CITIES = [
  "New Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Kolkata",
  "Hyderabad",
  "Goa",
  "Jaipur",
  "Kochi",
  "Lucknow",
  "Pune",
  "Ahmedabad",
];

const TABS = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "buses", label: "Buses", icon: Bus },
  { id: "bills", label: "Bills & Utilities", short: "Bills", icon: FileText },
];

// Date n days from today, in yyyy-mm-dd for <input type="date">
const inDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

/* ---------- Shared building blocks ---------- */

function Field({ icon: Icon, label, children, className = "" }) {
  return (
    <label
      className={`relative flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 transition focus-within:border-navy focus-within:ring-2 focus-within:ring-navy/10 ${className}`}
    >
      <Icon size={20} className="shrink-0 text-slate-600" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs text-slate-500">{label}</span>
        {children}
      </span>
    </label>
  );
}

const controlCls =
  "w-full appearance-none bg-transparent pr-6 text-[15px] font-semibold text-slate-900 outline-none";

function CitySelect({ value, onChange, exclude }) {
  return (
    <>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={controlCls}>
        {CITIES.filter((c) => c !== exclude).map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-4 text-slate-500" />
    </>
  );
}

function SearchButton({ icon: Icon, children }) {
  return (
    <button
      type="submit"
      className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-navy py-3.5 text-lg font-bold text-amber shadow-lg transition hover:bg-navy-light active:scale-[0.99]"
    >
      <Icon size={20} />
      {children}
    </button>
  );
}

function FromTo({ from, to, setFrom, setTo }) {
  const swap = () => {
    setFrom(to);
    setTo(from);
  };
  return (
    <div className="relative grid gap-3 sm:grid-cols-2">
      <Field icon={MapPin} label="From">
        <CitySelect value={from} onChange={setFrom} exclude={to} />
      </Field>
      <button
        type="button"
        onClick={swap}
        aria-label="Swap cities"
        className="absolute left-1/2 top-1/2 z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white shadow transition hover:rotate-180 hover:border-navy"
      >
        <ArrowLeftRight size={16} />
      </button>
      <Field icon={MapPin} label="To">
        <CitySelect value={to} onChange={setTo} exclude={from} />
      </Field>
    </div>
  );
}

/* ---------- Tab forms ---------- */

function FlightForm() {
  const [trip, setTrip] = useState("oneway");
  const [from, setFrom] = useState("New Delhi");
  const [to, setTo] = useState("Mumbai");
  const [depart, setDepart] = useState(inDays(5));
  const [ret, setRet] = useState(inDays(8));
  const [adults, setAdults] = useState(1);
  const [cabin, setCabin] = useState("Economy");

  const submit = (e) => {
    e.preventDefault();
    // TODO: hook up your flight search API / route here
    alert(
      `Searching ${trip === "round" ? "round-trip" : "one-way"} flights\n${from} → ${to}\n${depart}${
        trip === "round" ? ` – ${ret}` : ""
      }\n${adults} Adult(s), ${cabin}`
    );
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-3 flex gap-6">
        {[
          ["oneway", "One Way"],
          ["round", "Round Trip"],
        ].map(([val, label]) => (
          <label key={val} className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="radio"
              name="trip"
              value={val}
              checked={trip === val}
              onChange={() => setTrip(val)}
              className="h-4 w-4 accent-brand-orange"
            />
            {label}
          </label>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr]">
        <FromTo from={from} to={to} setFrom={setFrom} setTo={setTo} />

        <div className={`grid gap-3 ${trip === "round" ? "grid-cols-2" : ""}`}>
          <Field icon={CalendarDays} label="Departure">
            <input
              type="date"
              value={depart}
              min={inDays(0)}
              onChange={(e) => setDepart(e.target.value)}
              className={controlCls}
            />
          </Field>
          {trip === "round" && (
            <Field icon={CalendarDays} label="Return">
              <input
                type="date"
                value={ret}
                min={depart}
                onChange={(e) => setRet(e.target.value)}
                className={controlCls}
              />
            </Field>
          )}
        </div>

        <Field icon={User} label="Travellers & class">
          <span className="flex gap-2">
            <select
              value={adults}
              onChange={(e) => setAdults(+e.target.value)}
              className="appearance-none bg-transparent text-[15px] font-semibold outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <option key={n} value={n}>
                  {n} Adult{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <select
              value={cabin}
              onChange={(e) => setCabin(e.target.value)}
              className="appearance-none bg-transparent text-[15px] font-semibold text-slate-600 outline-none"
            >
              {["Economy", "Premium Economy", "Business"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </span>
        </Field>
      </div>

      <SearchButton icon={Plane}>Search Flights</SearchButton>
    </form>
  );
}

function BusForm() {
  const [from, setFrom] = useState("New Delhi");
  const [to, setTo] = useState("Jaipur");
  const [date, setDate] = useState(inDays(1));

  const submit = (e) => {
    e.preventDefault();
    // TODO: hook up your bus search API / route here
    alert(`Searching buses\n${from} → ${to} on ${date}`);
  };

  return (
    <form onSubmit={submit}>
      <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
        <FromTo from={from} to={to} setFrom={setFrom} setTo={setTo} />
        <Field icon={CalendarDays} label="Date of journey">
          <input
            type="date"
            value={date}
            min={inDays(0)}
            onChange={(e) => setDate(e.target.value)}
            className={controlCls}
          />
        </Field>
      </div>
      <SearchButton icon={Bus}>Search Buses</SearchButton>
    </form>
  );
}

// Ids are the Bharat Connect category ids the customer portal uses; labels are the official names.
const BILL_TYPES = [
  { id: "mobile-prepaid", label: "Mobile Prepaid", icon: Smartphone, field: "Mobile number" },
  { id: "dth", label: "DTH", icon: Tv, field: "Subscriber ID" },
  { id: "electricity", label: "Electricity", icon: Zap, field: "Consumer number" },
  { id: "gas", label: "Gas", icon: Flame, field: "Customer ID" },
  { id: "water", label: "Water", icon: Droplet, field: "Connection number" },
  { id: "broadband", label: "Broadband Postpaid", icon: Wifi, field: "Account number" },
];

// Bills are fetched and paid on the customer portal; this form only takes the customer there.
function BillsForm() {
  const [type, setType] = useState("mobile-prepaid");
  const [number, setNumber] = useState("");
  const current = BILL_TYPES.find((b) => b.id === type);
  const mobile = type === "mobile-prepaid";

  const submit = (e) => {
    e.preventDefault();
    window.location.href = `${CATEGORIES_URL}/${type}?number=${encodeURIComponent(number.trim())}`;
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BMnemonic className="border border-slate-200" />
          <div>
            <p className="text-sm font-bold text-navy">Pay bills with Bharat Connect</p>
            <a href={CATEGORIES_URL} className="text-xs font-semibold text-brand-orange hover:underline">
              View all 30 categories →
            </a>
          </div>
        </div>
        <BharatConnectLogo />
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {BILL_TYPES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => { setType(id); setNumber(""); }}
            className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition ${
              type === id
                ? "border-navy bg-navy text-amber"
                : "border-slate-200 bg-white text-slate-700 hover:border-navy"
            }`}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
      </div>
      <Field icon={current.icon} label={current.field}>
        <input
          required
          value={number}
          onChange={(e) => setNumber(mobile ? e.target.value.replace(/\D/g, "") : e.target.value.replace(/[^A-Za-z0-9]/g, ""))}
          placeholder={`Enter ${current.field.toLowerCase()}`}
          inputMode={mobile ? "numeric" : "text"}
          maxLength={mobile ? 10 : 30}
          pattern={mobile ? "[6-9][0-9]{9}" : "[A-Za-z0-9]{3,30}"}
          title={mobile ? "A 10 digit mobile number" : "3 to 30 letters or digits"}
          className={`${controlCls} placeholder:font-normal placeholder:text-slate-400`}
        />
      </Field>
      <SearchButton icon={FileText}>
        {mobile ? "Proceed to Recharge" : "Fetch Bill"}
      </SearchButton>
    </form>
  );
}

/* ---------- Widget ---------- */

export default function SearchWidget() {
  const [tab, setTab] = useState("flights");

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-navy/20">
      <div role="tablist" className="grid grid-cols-3 bg-slate-100 p-1.5">
        {TABS.map(({ id, label, short, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-bold transition sm:text-base ${
              tab === id ? "bg-navy text-amber shadow" : "text-navy hover:bg-white"
            }`}
          >
            <Icon size={20} />
            <span className="truncate sm:hidden">{short ?? label}</span>
            <span className="hidden truncate sm:inline">{label}</span>
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        {tab === "flights" && <FlightForm />}
        {tab === "buses" && <BusForm />}
        {tab === "bills" && <BillsForm />}
      </div>
    </div>
  );
}