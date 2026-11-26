import Image from "next/image";
import { CalendarPlus, LayoutGrid } from "lucide-react";
import { Search, CalendarDays, House, ArrowRight } from "lucide-react";
import { Star } from "lucide-react";

export default function Home() {
return (
    
    <main>
        {/* Hero Section */}
        <section className="min-h-[80vh] bg-[#f8fafc] flex items-center" data-aos="fade-down">

            <div className="container mx-auto px-6 flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <p className="text-blue-600 tracking-widest font-semibold mb-4" data-aos="fade-right">
                        YOUR HOME, OUR CARE
                    </p>

                    <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-6" data-aos="fade-right">
                        Professional Home Services
                        <span className="text-blue-600"> Made Easy</span>
                    </h1>

                <p className="text-slate-600 text-lg mb-8" data-aos="fade-right">
                    Book trusted professionals for cleaning, maintenance <br className="hidden md:block" />
                    and all your home needs.
                </p>

            <div className="flex gap-4" data-aos="fade-right">
                <button className="bg-blue-600 cursor-pointer text-white md:px-7 md:py-3 rounded-lg flex items-center md:gap-2 hover:bg-blue-700">
                    <CalendarPlus size={20} /> 
                    Book a Service
                </button>

                <button className="border border-slate-300 cursor-pointer text-slate-800 md:px-7 md:py-3 px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-slate-100">
                    <LayoutGrid size={20} />
                    Explore Services
                </button>
            </div>
            </div>

            <div className="order-1 md:order-2 relative w-full max-w-[550px] mx-auto aspect-square mt-6 md:mt-0">

            <div className="absolute inset-0 bg-blue-100 rounded-full scale-95"></div>

            <div className="absolute inset-8 overflow-hidden rounded-[60%_60%_60%_60%]">
              <Image
              src="/images/hero3.jpg"
              alt="Professional Home Cleaning"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              />
            </div>

            </div>
            </div>
        </section>

        
        {/* Services Section */}
        <section className="bg-white py-20 px-6" data-aos="fade-down">

        <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-blue-600 tracking-widest font-semibold mb-3">
            OUR SERVICES
          </p>
          <h2 className="text-4xl font-bold text-slate-900">
            What We Offer
          </h2>

          <p className="text-slate-500 mt-4 text-lg">
            Professional services to make your home better.
          </p>

        </div>

      {/* Services Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-7" data-aos="fade-up">

        {[
        {
          image: "/images/cleaning.jpg",
          title: "Cleaning",
          desc: "Keep your home spotless and fresh."
        },
        {
          image: "/images/maintenance.jpg",
          title: "Maintenance",
          desc: "Reliable solutions for home repairs."
        },
        {
          image: "/images/plumbing.jpg",
          title: "Plumbing",
          desc: "Professional solutions for water issues."
        },
        {
          image: "/images/painting.jpg",
          title: "Painting",
          desc: "Give your home a beautiful new look."
        },
        {
          image: "/images/moving.jpg",
          title: "Moving",
          desc: "Make moving to your new home easier."
        },

        ].map((service) => (

        <div
          key={service.title}
          className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="zoom-in"
        >

          {/* Service Image */}
          <div className="relative w-full h-58 overflow-hidden">

            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />

          </div>

          {/* Service Details */}
          <div className="p-6 text-center">

            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {service.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              {service.desc}
            </p>

            <button className="text-blue-600 cursor-pointer font-semibold hover:text-blue-800 transition">
              Explore
              <span className="ml-2">→</span>
            </button>

          </div>
          </div>
          ))}
          </div>
        </div>
      </section>

      
        {/* How It Works Section */}
        <section className="bg-[#f8fafc] py-20 px-6" data-aos="fade-up">
          <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold mb-3 tracking-widest">
            HOW IT WORKS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Get the Help You Need in
            <span className="text-blue-600"> 3 Simple Steps</span>
          </h2>
          <p className="text-slate-500 mt-4 text-lg">
            Booking trusted home services has never been easier.
          </p>
        </div>

        {/* Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="zoom-in">

          {[
          {
          number: "01",
          title: "Choose a Service",
          desc: "Find the right service that fits your home needs.",
          image: "/images/step1.jpeg"
          },
          {
          number: "02",
          title: "Book an Appointment",
          desc: "Choose your preferred date and time easily.",
          image: "/images/step2.jpeg"
          },
          {
          number: "03",
          title: "Get Your Service",
          desc: "Relax while our professionals take care of your home.",
          image: "/images/step3.jpeg"
          }
          ].map((step, index) => (
          <div
            key={step.number}
            data-aos="fade-up"
            data-aos-delay={index * 200}
            className="bg-white p-9 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center"
          >

            <span className="text-sm font-bold text-blue-200">
              {step.number}
            </span>

      <div className="w-full h-48 my-6">
        <Image
          src={step.image}
          alt={step.title}
          width={500}
          height={300}
          className="w-full h-full object-cover rounded-xl hover:scale-105 transition-transform duration-500 "
        />
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-3">
        {step.title}
      </h3>

      <p className="text-slate-500 text-sm leading-7">
        {step.desc}
      </p>

    </div>
  ))}

</div>

      <div className="text-center mt-12" data-aos="fade-up">
        <button className="bg-blue-600 text-white cursor-pointer px-8 py-3.5 rounded-xl font-semibold flex items-center justify-center mx-auto  hover:bg-blue-700 transition shadow-md shadow-blue-200">
          Book a Service <ArrowRight size={20} className="ml-2" />
        </button>
      </div>

      </div>
      </section>


      {/* Customer Reviews Section */}
      <section className="bg-[#f8fafc] py-20 px-6" data-aos="fade-up">
      <div className="max-w-7xl mx-auto">

      <div className="text-center mb-14">
        <p className="text-blue-600 font-semibold tracking-widest mb-3">
          CUSTOMER REVIEWS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          What Our <span className="text-blue-600">Customers</span> Say
        </h2>
        <p className="text-slate-500 mt-4 text-lg">
          Real experiences from happy HomeCare customers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-aos="zoom-in">
        {[
        {
          name: "Sarah Ahmed",
          role: "Homeowner",
          initials: "SA",
          review: "HomeCare made my life so much easier! The service was professional and very helpful."
        },
        {
          name: "Omar Khaled",
          role: "Homeowner",
          initials: "OK",
          review: "Great service and a very easy booking process. Highly recommended!"
        },
        {
          name: "Layla Mansour",
          role: "Homeowner",
          initials: "LM",
          review: "Professional team and excellent service. My home is in good hands with HomeCare."
        }
        ].map((review) => (
        <div
          key={review.name}
          className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
        >

          <div className="flex items-center gap-4 mb-6">

            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
              {review.initials}
            </div>

            <div>
              <h3 className="font-bold text-lg text-slate-900">
                {review.name}
              </h3>

              <p className="text-slate-500 text-sm">
                {review.role}
              </p>
            </div>
          </div>

          <div className="flex gap-1 mb-5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={17}
                className="fill-amber-400 text-amber-400"
              />

            ))}
          </div>

          <p className="text-slate-600 leading-7">
            "{review.review}"
          </p>

        </div>
        ))}

        </div>

        </div>
        </section>
    </main>
);
}
