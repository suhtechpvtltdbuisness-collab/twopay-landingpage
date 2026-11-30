export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] pt-40 pb-32 text-center">
      <div className="absolute -top-37.5 -left-37.5 w-100 h-100 bg-[#2FA01C]/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-37.5 -right-37.5 w-100 h-100 bg-[#2FA01C]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-[#1c3b22]">
          Empowering{" "}
          <span className="text-[#2FA01C]">Digital Travel Booking</span> with
          Innovation &amp; Trust
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto mb-12">
          We deliver secure, scalable, and high-performance flight and bus
          booking services designed for Retailers and Customers — powering
          seamless travel experiences across India.
        </p>
        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="#services"
            className="px-8 py-4 rounded-2xl font-semibold text-white bg-[#FA9801] shadow-[6px_6px_16px_rgba(47,160,28,0.3)] hover:scale-105 transition-all duration-300"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}
