
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative h-[400px] md:h-[430px] overflow-hidden" data-aos="fade-up">
        <Image
          src="/images/contact.jpg"
          alt="Elegant HomeCare interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-[#101D35]/60" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div>
            <p className="text-blue-600 font-semibold tracking-[0.3em] text-sm mb-5" data-aos="fade-down">
            GET IN TOUCH
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" data-aos="fade-up">
              Contact Us
            </h1>
            <p className="text-white/90 mt-6 max-w-xl" data-aos="fade-up">
              Have a question or need assistance? We're just a message away. Get in touch with our team today
            </p>
        </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#F8FAFC] px-6 pt-16 md:pt-20 pb-24 lg:pb-[150px]">
        <div className="max-w-7xl mx-auto relative">

          <div className="grid md:grid-cols-2 gap-12">

            {/* Map */}
            <div className="h-[380px] md:h-[430px] overflow-hidden shadow-sm" data-aos="fade-down">
              <iframe
                title="HomeCare location in Nablus"
                src="https://www.google.com/maps?q=Nablus%2C%20Palestine&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                className="border-0"
                allowFullScreen
              />
            </div>



      {/* Working Hours */}
      <div className=" bg-white rounded-2xl border md:h-[430px] border-slate-100 shadow-sm p-7 md:p-9" data-aos="fade-down">

      <div className="flex items-center gap-3 mb-5">
      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
        <Clock className="text-blue-600" size={25} />
      </div>

      <div>
        <p className="text-blue-600 text-xs font-bold tracking-widest">
          OUR SCHEDULE
        </p>
        <h3 className="text-2xl font-bold text-[#101D35]">
          Working Hours
        </h3>
      </div>
      </div>

        <p className="text-slate-500 text-sm mb-6">
          We're available to help you take care of your home.
        </p>

      <div className="space-y-4">

      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <span className="text-slate-600 text-sm font-medium">
          Monday – Friday
        </span>
        <span className="text-[#101D35] text-sm font-semibold">
          9:00 AM – 6:00 PM
        </span>
      </div>

      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <span className="text-slate-600 text-sm font-medium">
          Saturday
        </span>
        <span className="text-[#101D35] text-sm font-semibold">
          10:00 AM – 4:00 PM
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-slate-600 text-sm font-medium">
          Sunday
        </span>
        <span className="text-red-500 text-sm font-semibold">
          Closed
        </span>
      </div>

      </div>

      <div className="mt-7 bg-blue-50 rounded-xl p-4 flex items-center gap-3">
      <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
        <p className="text-[#101D35] text-sm font-medium">
          We're here to make your home life easier.
        </p>
      </div>

      </div>

      {/* Contact Form */}
      <div className="relative lg:absolute lg:left-160 lg:top-[490px] lg:w-[48%] md:ml-5 mt-7 lg:mt-0 bg-[#101D35] p-7 md:p-10 shadow-2xl" data-aos="fade-up">

      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-px bg-blue-400"></span>
        <p className="text-blue-300 text-xs tracking-widest font-semibold">
          CONTACT FORM
        </p>
      </div>

        <h2 className="text-3xl font-bold text-white mb-7">
          Send a Message
        </h2>

        <form className="space-y-5">

        <input
        type="text"
        placeholder="Name"
        className="w-full bg-transparent border-b border-white/20 text-white placeholder:text-slate-400 py-3 outline-none focus:border-blue-400 text-sm"
        />

        <input
        type="email"
        placeholder="Email"
        className="w-full bg-transparent border-b border-white/20 text-white placeholder:text-slate-400 py-3 outline-none focus:border-blue-400 text-sm"
        />

        <input
        type="tel"
        placeholder="Phone Number"
        className="w-full bg-transparent border-b border-white/20 text-white placeholder:text-slate-400 py-3 outline-none focus:border-blue-400 text-sm"
        />

          <textarea
          rows={3}
          placeholder="Your Message"
          className="w-full bg-transparent border-b border-white/20 text-white placeholder:text-slate-400 py-3 outline-none focus:border-blue-400 resize-none text-sm"
          />

        <button
        type="button"
        className="mt-2 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-8 py-3 text-md font-semibold tracking-wider transition"
        >
          SEND MESSAGE
        </button>

        </form>
          </div>

      {/* Contact Information */}
      
      <div className="md:pl-8 pt-10" data-aos="fade-down">

      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-px bg-blue-500"></span>
        <p className="text-blue-600 text-xs font-semibold tracking-widest">
          CONTACT US
        </p>
      </div>

      <h2 className="text-3xl font-bold text-[#101D35] mb-7">
        Let's Start a Conversation
      </h2>

      <div className="space-y-5 text-sm text-slate-600">

      <div className="flex items-start gap-3">
        <Phone size={25} className="text-blue-600 mt-3" />
          <div>
            <p className="font-semibold text-xl text-[#101D35]">Phone</p>
            <p className="mt-1 text-md">059 456 1575</p>
          </div>
      </div>

      <div className="flex items-start gap-3">
        <Mail size={25} className="text-blue-600 mt-3" />
          <div>
            <p className="font-semibold text-xl text-[#101D35]">Email</p>
            <p className="mt-1">homecare@gmail.com</p>
          </div>
      </div>

      <div className="flex items-start gap-3">
        <MapPin size={25} className="text-blue-600 mt-3" />
          <div>
            <p className="font-semibold text-xl text-[#101D35]">Address</p>
            <p className="mt-1">Nablus, Palestine</p>
          </div>
      </div>

      </div>

        <a
        href="https://www.google.com/maps/search/?api=1&query=Nablus%2C+Palestine"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 mt-7 text-blue-600 font-semibold text-sm hover:gap-5 transition-all"
        >

        <span className="w-8 h-px bg-blue-600"></span>
          GET DIRECTIONS
            <ArrowRight size={16} />
        </a>

      <div className="mt-8">
        <p className="text-[#101D35] text-md font-bold mb-4">
          FOLLOW US
        </p>

      <div className="flex gap-3">
        {["f", "𝕏", "in"].map((social, index) => (
          <a
          key={index}
          href="#"
          className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
          >

          <span className="text-md font-semibold">{social}</span>
          </a>
        ))}
      </div>
      </div>

      </div>
      </div>

        </div>
      </section>

    </main>
  );
}
