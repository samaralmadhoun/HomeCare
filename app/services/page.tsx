import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
    {
    title: "Home Cleaning",
    description: "Enjoy a fresh and spotless home with professional cleaning services.",
    image: "/images/cleaning.jpg",
    number: "01",
    },
    {
    title: "Home Maintenance",
    description: "Keep your home in perfect condition with reliable maintenance solutions.",
    image: "/images/maintenance.jpg",
    number: "02",
    },
    {
    title: "Plumbing Services",
    description: "Get dependable plumbing solutions for your everyday home needs.",
    image: "/images/plumbing.jpg",
    number: "03",
    }, 
    {
    title: "Painting Services",
    description: "Give your home a fresh look with professional painting services.",
    image: "/images/painting.jpg",
    number: "04",
    },
    {
    title: "Moving Services",
    description: "Make moving easier with organized and reliable moving assistance.",
    image: "/images/moving.jpg",
    number: "05",
    },
];

export default function ServicesPage() {
return (
    <main className="bg-white">

    {/* Hero Section */}
    <section className="relative min-h-[500px]" data-aos="fade-up">

      <Image
          src="/images/service.jpg"
          alt="HomeCare booking"
          fill
          priority
          className="object-cover object-[70%_30%]"
          sizes="100vw"
          />

        <div className="absolute inset-0 bg-[#101D35]/80" />

    <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
    <div className="max-w-2xl">

        <p className="text-blue-600 font-semibold tracking-[0.3em] text-sm mb-5" data-aos="fade-down">
            EXPLORE OUR SERVICES
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" data-aos="fade-down">
            Everything Your Home Needs
            <span className="block text-blue-600 mt-2" data-aos="fade-up">
                All in One Place.
            </span>
        </h1>
        <p className="text-white/90 mt-6 max-w-xl" data-aos="fade-up">
            From cleaning and maintenance to plumbing and painting, discover reliable services designed to make your home more comfortable.
        </p>
    </div>
    </div>
    </section>

    {/* Services Section */}
    <section className="py-24 px-6" data-aos="fade-up">
        <div className="max-w-7xl mx-auto" data-aos="fade-up">

        <div className="mb-14" >
            <p className="text-blue-600 font-semibold tracking-widest text-sm mb-3">
                WHAT WE OFFER
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                Services Designed for Your Home
            </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service) => (
                <div
                key={service.number}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl transition duration-300"
                >

                <div className="relative h-80 overflow-hidden" data-aos="zoom-in">
                    <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    <span className="absolute top-5 left-5 bg-white/90 text-slate-900 px-4 py-2 rounded-full text-sm font-bold">
                        {service.number}
                    </span>
                </div>

                <div className="p-7">
                    <h3 className="text-xl font-bold text-slate-900">
                        {service.title}
                    </h3>
                    <p className="text-slate-500 leading-7 mt-3">
                    {service.description}
                    </p>

                <Link
                href="/booking"
                className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:gap-4 transition-all"
                >
                    Book This Service
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto rounded-[2rem] bg-cover bg-center px-8 py-16 md:p-16 text-center relative overflow-hidden"
          style={{ backgroundImage: "url('/images/booking2.jpg')" }} data-aos="fade-up">

            <div className="absolute inset-0 bg-[#101D35]/70"></div>

          <p className="text-amber-400 tracking-widest text-sm font-semibold mb-4 relative z-10">
            LETS MAKE IT EASIER
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white relative z-10">
            Ready to Experience Better Home Care?
          </h2>

          <p className="text-slate-300 mt-6 max-w-2xl mx-auto leading-8 relative z-10">
            Choose the service you need and let us take care of the rest.
          </p>

          <Link
            href="/booking"
            className="inline-flex items-center gap-3 mt-8 hover:scale-105 transition-transform duration-500 bg-amber-400 text-[#101D35] px-8 py-4 rounded-full font-bold hover:bg-amber-300 transition" data-aos="zoom-in">
            Book a Service
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </main>
  );
}
