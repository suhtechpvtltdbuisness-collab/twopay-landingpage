<<<<<<< HEAD
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
=======
import { Headphones, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
>>>>>>> 5eabc6f (updates)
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
<<<<<<< HEAD
    <section id="contact" className="bg-white py-20 md:py-24">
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
=======
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#f4f7fa] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal mb-12 sm:mb-14 rounded-3xl bg-gradient-to-r from-[#0c4a12] via-[#157a1c] to-[#0c4a12] p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white">
          <div className="flex items-start sm:items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-white/10 text-[#f5b727] shrink-0">
              <Headphones size={28} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Need help with a booking or onboarding?
              </h2>
              <p className="text-sm sm:text-base text-emerald-100 mt-1">
                Our support team is ready to help you scale securely, anytime.
              </p>
            </div>
          </div>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f5b727] hover:bg-[#e5a514] hover:-translate-y-0.5 text-[#062348] font-bold text-sm sm:text-base shadow-md transition-all shrink-0"
          >
            <MessageSquare size={18} />
            <span>Contact Support</span>
          </a>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#062348] mb-3">
            Let&apos;s <span className="text-[#157a1c]">Connect</span>
          </h2>
          <p className="text-sm sm:text-base max-w-2xl mx-auto text-slate-600">
            Have questions about our travel booking services or need onboarding
            support? Reach out through any channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="scroll-reveal group bg-white p-7 sm:p-8 rounded-3xl shadow-sm border border-slate-200/90 hover:shadow-lg hover:border-[#157a1c]/35 hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-5">
              <div className="p-4 rounded-2xl bg-[#062348] text-[#f5b727] group-hover:scale-110 transition-transform duration-300">
                <Mail size={26} />
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#062348] mb-2">
              Email Support
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Reach out to our support team anytime.
            </p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="font-semibold text-[#157a1c] hover:underline break-all"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="scroll-reveal group bg-white p-7 sm:p-8 rounded-3xl shadow-sm border border-slate-200/90 hover:shadow-lg hover:border-[#157a1c]/35 hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-5">
              <div className="p-4 rounded-2xl bg-[#062348] text-[#f5b727] group-hover:scale-110 transition-transform duration-300">
                <Phone size={26} />
>>>>>>> 5eabc6f (updates)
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
<<<<<<< HEAD
          ))}
=======
            <h3 className="text-lg font-bold text-[#062348] mb-2">Call Us</h3>
            <p className="text-slate-600 text-sm mb-4">
              Speak directly with our onboarding team.
            </p>
            <a
              href={`tel:${COMPANY_INFO.phoneNo}`}
              className="font-semibold text-[#157a1c] hover:underline"
            >
              {COMPANY_INFO.showPhoneNo}
            </a>
          </div>

          <div className="scroll-reveal group bg-white p-7 sm:p-8 rounded-3xl shadow-sm border border-slate-200/90 hover:shadow-lg hover:border-[#157a1c]/35 hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-5">
              <div className="p-4 rounded-2xl bg-[#062348] text-[#f5b727] group-hover:scale-110 transition-transform duration-300">
                <MapPin size={26} />
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#062348] mb-2">
              Corporate Office
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-5">
              {COMPANY_INFO.address}
            </p>
            <a
              href="https://maps.app.goo.gl/Dz5VTSTALyNekw6G7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#157a1c] hover:underline"
            >
              <MapPin size={16} />
              <span>Find us here</span>
            </a>
          </div>
>>>>>>> 5eabc6f (updates)
        </div>
      </div>
    </section>
  );
}