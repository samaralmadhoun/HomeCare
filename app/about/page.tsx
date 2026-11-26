import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Clock3, Users, Award, ArrowRight, CheckCircle2} from "lucide-react";

export default function About() {
return (
    <main className="bg-white text-slate-900">

    {/* Hero */}
    <section className="bg-[#f4f8fc] px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center " data-aos="fade-up">

        <div data-aos="fade-left">
            <p className="text-blue-600 font-bold tracking-[0.2em] text-sm mb-5">
                ABOUT US
            </p>
            <h1 className="text-4xl md:leading-20 leading-12 md:text-6xl font-bold">
                We Make Your Home
                <span className="text-blue-600"> Better Place.</span>
            </h1>
            <p className="text-slate-500 text-lg leading-8 mt-5 max-w-lg">
                From everyday cleaning to essential home repairs,
                we bring reliable home services together in one place.
                Your comfort is our priority.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
                <Link
                href="/services"
                className="bg-blue-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center gap-3"
                >
                Explore Services
                <ArrowRight size={19} />
                </Link>
            </div>
        </div>

        <div className="relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-[2rem] rotate-3"></div>
            <div className="relative h-[350px] md:h-[500px] overflow-hidden rounded-[2rem] shadow-xl" data-aos="fade-right">
                <Image
                src="/images/hero.jpg"
                alt="HomeCare home services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
        </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        <div className="grid grid-cols-2 gap-4 order-2 md:order-1" data-aos="fade-left">
        <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden">
          <Image
          src="/images/cleaning2.jpg"
          alt="Home cleaning service"
          fill
          className="md:object-cover object-contain"
          sizes="50vw"
          />
        </div>

        <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden mt-10">
          <Image
          src="/images/maintenance2.jpg"
          alt="Home maintenance service"
          fill
          className="md:object-cover object-contain"
          sizes="50vw"
          />
        </div>
        </div>

    <div className="order-1 md:order-2" data-aos="fade-right">
      <p className="text-blue-600 font-bold tracking-widest text-sm mb-4">
        WHO WE ARE
      </p>
      <h2 className="text-3xl md:text-5xl font-bold leading-tight">
        Taking Care of Your Home,
        <span className="text-blue-600"> One Service at a Time.</span>
      </h2>
      <p className="text-slate-500 leading-8 mt-7">
        HomeCare is a home services platform designed to make
        finding and booking home assistance easier.
        We bring different services together so customers
        can manage their home needs with confidence.
      </p>

      <div className="space-y-4 mt-8">
        {[
          "Convenient home service booking",
          "A variety of services in one place",
          "A focus on quality and customer satisfaction",
        ].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <CheckCircle2 className="text-blue-600 shrink-0" size={21} />
            <p className="text-slate-700">{item}</p>
          </div>
        ))}
        </div>
      </div>

      </div>
      </section>


      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto" data-aos="fade-up">

          <div className="max-w-2xl mb-14">
            <p className="text-blue-600 font-bold tracking-widest text-sm mb-4">
              WHY HOMECARE
            </p>

            <h2 className="text-3xl md:text-5xl font-bold">
              A Better Way to Care for Your Home.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="zoom-in">

            {[
              {
                icon: ShieldCheck,
                title: "Reliable Services",
                desc: "A convenient way to find the home services you need.",
              },
              {
                icon: Clock3,
                title: "Save Your Time",
                desc: "An easy booking experience that fits your schedule.",
              },
              {
                icon: Users,
                title: "Multiple Services",
                desc: "Different home solutions gathered in one platform.",
              },
              {
                icon: Award,
                title: "Quality Matters",
                desc: "We put customer satisfaction at the heart of our experience.",
              },
              ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-7">
                    <Icon size={29} className="text-blue-600" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-500 leading-7 text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] bg-[#101D35]" data-aos="fade-up">

        <div className="grid md:grid-cols-2 items-center">

        <div className="relative z-10 px-8 py-16 md:px-14 md:py-20">

          <p className="text-amber-400 uppercase tracking-[0.3em] text-sm font-semibold mb-6">
            Experience Better Living
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Your Home
            <span className="block text-amber-400 mt-2">
              Deserves the Best.
              </span>
          </h2>
          <p className="text-slate-300 leading-8 mt-7 max-w-lg">
            Enjoy a better home experience with trusted services
            designed around your needs. Let us take care of the details.
          </p>

          <Link
          href="/booking"
          className="inline-flex items-center gap-3 mt-9 bg-amber-400 text-[#101D35] px-8 py-4 rounded-full font-bold hover:bg-amber-300 transition duration-300" data-aos="zoom-in"
          >
            Book Your Service
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="relative h-[350px] md:h-[520px]">

        <Image
          src="/images/CTA.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101D35] via-[#101D35]/30 to-transparent md:block hidden" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/40 to-transparent md:hidden" />
        </div>
      </div>

      <div className="absolute -top-24 -left-24 w-72 h-72 border border-amber-400/10 rounded-full pointer-events-none" />
      </div>
    </section>

    </main>
  );
}
