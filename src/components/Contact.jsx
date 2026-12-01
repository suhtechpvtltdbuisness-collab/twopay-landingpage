import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "../constants/companyInfo";
import SectionHeading from "./SectionHeading";

const CARDS = [
  {
    icon: Mail,
    title: "Email Support",
    text: "Reach out to our support team anytime.",
    link: { href: `mailto:${COMPANY_INFO.email}`, label: COMPANY_INFO.email },
  },
  {
    icon: Phone,
    title: "Call Us",
    text: "Speak directly with our onboarding team.",
    link: { href: `tel:${COMPANY_INFO.phoneNo}`, label: COMPANY_INFO.showPhoneNo },
  },
  {
    icon: MapPin,
    title: "Corporate Office",
    text: COMPANY_INFO.address,
    link: { href: "https://maps.app.goo.gl/Dz5VTSTALyNekw6G7", label: "Find us here", external: true },
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#eef4fb] py-6 sm:py-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="Contact"
          title="Let's"
          highlight="Connect"
          sub="Have questions about our travel booking services or need onboarding support? Our team is here to help you scale securely."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, text, link }, i) => (
            <div
              key={title}
              className={`${i === 2 ? "sm:col-span-2 lg:col-span-1 " : ""}group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8 transition hover:-translate-y-1 hover:border-amber hover:shadow-xl`}
            >
              <div className="mb-4 grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mb-2 text-lg font-bold sm:text-xl text-navy">{title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:mb-5 sm:text-base">{text}</p>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-auto inline-flex items-center gap-2 break-all font-semibold text-brand-orange hover:underline"
              >
                {link.label} <ArrowRight size={16} className="shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}