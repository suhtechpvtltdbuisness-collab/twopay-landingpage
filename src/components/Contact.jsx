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
    <section id="contact" className="bg-[#eef4fb] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          label="Contact"
          title="Let's"
          highlight="Connect"
          sub="Have questions about our travel booking services or need onboarding support? Our team is here to help you scale securely."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, text, link }) => (
            <div
              key={title}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-amber hover:shadow-xl"
            >
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-full bg-navy text-amber transition group-hover:bg-amber group-hover:text-navy">
                <Icon size={26} />
              </div>
              <h3 className="mb-2 text-xl font-bold text-navy">{title}</h3>
              <p className="mb-5 leading-relaxed text-slate-600">{text}</p>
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