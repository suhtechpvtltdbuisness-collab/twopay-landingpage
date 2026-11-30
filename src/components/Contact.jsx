import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "../constants/companyInfo";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 text-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#2FA01C]">Let&apos;s Connect</span>
          </h2>
          <p className="text-md max-w-2xl mx-auto text-black/80">
            Have questions about our travel booking services or need onboarding
            support? Our team is here to help you scale securely.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/40 hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-green-100 text-green-700">
                <Mail size={28} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Email Support</h3>
            <p className="text-black/70 mb-4">
              Reach out to our support team anytime.
            </p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="font-medium text-green-700 hover:underline"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/40 hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-green-100 text-green-700">
                <Phone size={28} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <p className="text-black/70 mb-4">
              Speak directly with our onboarding team.
            </p>
            <a
              href={`tel:${COMPANY_INFO.phoneNo}`}
              className="font-medium text-green-700 hover:underline"
            >
              {COMPANY_INFO.showPhoneNo}
            </a>
          </div>

          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/40 hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-green-100 text-green-700">
                <MapPin size={28} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Corporate Office</h3>
            <p className="text-black/70 leading-relaxed mb-6">
              {COMPANY_INFO.address}
            </p>
            <a
              href="https://maps.app.goo.gl/Dz5VTSTALyNekw6G7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-700 font-medium hover:text-green-800 transition-colors duration-300"
            >
              📍 Find us here
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
