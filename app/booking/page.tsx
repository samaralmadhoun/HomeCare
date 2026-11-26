"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarDays, ShieldCheck, Sparkles, User, Phone } from "lucide-react";

export default function BookingPage() {
const [phone, setPhone] = useState("");

return (
    <main className="bg-slate-50">

    {/* Hero Section */}
    <section className="relative min-h-[500px]" data-aos="fade-up">

    <Image
    src="/images/booking.jpg"
    alt="HomeCare booking"
    fill
    priority
    className="object-cover object-top"
    sizes="100vw"
    />

    <div className="absolute inset-0 bg-[#101D35]/80" />

    <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
    <div className="max-w-2xl">

        <p className="text-blue-600 font-semibold tracking-[0.3em] text-sm mb-5" data-aos="fade-down">
            BOOK YOUR SERVICE
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" data-aos="fade-down">
            Let's Make Your Home
            <span className="block text-blue-600 mt-2" data-aos="fade-down">
                A Better Place.
            </span>
        </h1>
        <p className="text-white/90 mt-6 max-w-xl" data-aos="fade-down">
            Schedule your home service in just a few simple steps.
            We're here to make your life easier.
        </p>
    </div>
    </div>

    </section>

    {/* Booking Section */}
    <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-7 md:p-12 shadow-sm border border-slate-100" data-aos="fade-right">

            <div className="mb-10">
              <p className="text-blue-600 font-semibold text-sm tracking-widest mb-3">
                BOOKING DETAILS
              </p>
              <h2 className="text-3xl font-bold text-slate-900">
                Schedule Your Service
              </h2>
              <p className="text-slate-500 mt-3">
                Fill in the details below to request your booking.
              </p>
            </div>

            <form className="space-y-7">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <User className="text-blue-600" size={20} />
                  Personal Information
                </h3>

                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder=""
                      className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>

                    <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, ""));
                    }}
                    placeholder="xxx xxx xxxx"
                    className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                </div>
              </div>

              <div className="border-t border-slate-100" />

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <Sparkles className="text-blue-600" size={20} />
                  Service Details
                </h3>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Select Service
                    </label>

                    <select
                      defaultValue=""
                      className="w-full rounded-xl border cursor-pointer border-slate-200 px-4 py-4 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-600"
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      <option>Home Cleaning</option>
                      <option>Home Maintenance</option>
                      <option>Plumbing Services</option>
                      <option>Painting Services</option>
                      <option>Moving Services</option>
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Preferred Date
                      </label>
                      
                      <div className="relative">
                      
                        <input
                          type="date"
                          className="w-full rounded-xl border cursor-pointer border-slate-200 pl-5 pr-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Preferred Time
                      </label>
                      
                      <div className="relative">
                        
                        <input
                          type="time"
                          className="w-full rounded-xl border cursor-pointer border-slate-200 pl-5 pr-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-600"
                        />
                      </div>
                    </div>

                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Address
                    </label>

                    <div className="relative">
                      
                      <textarea
                        placeholder="Enter your full address"
                        className="w-full rounded-xl border border-slate-200 pl-5 pr-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Additional Notes (Optional)
                    </label>

                    <textarea
                      placeholder="Tell us anything we should know..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                    />
                  </div>

                </div>
              </div>

              <button
                type="button"
                className="w-full bg-blue-600 cursor-pointer hover:bg-[#101D35] text-white font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition duration-300"
              >
                Confirm Booking
                <ArrowRight size={20} />
              </button>

            </form>
          </div>

          {/* Side Information */}
          <div className="space-y-6" data-aos="fade-left">

            <div className="bg-[#101D35] rounded-3xl p-8 text-white">

              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-7">
                <ShieldCheck className="text-blue-400" size={30} />
              </div>

              <h3 className="text-2xl font-bold">
                Your Home Is in Good Hands.
              </h3>

              <p className="text-slate-300 leading-7 mt-4">
                We make booking home services simple,
                convenient, and stress-free.
              </p>

              <div className="border-t border-white/10 my-7" />

              <div className="space-y-6">

                <div className="flex gap-4">
                  <CalendarDays className="text-blue-400 shrink-0" size={22} />
                  <div>
                    <h4 className="font-semibold">Flexible Scheduling</h4>
                    <p className="text-sm text-slate-400 mt-1">
                      Choose a date and time that works for you.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ShieldCheck className="text-blue-400 shrink-0" size={22} />
                  <div>
                    <h4 className="font-semibold">Reliable Services</h4>
                    <p className="text-sm text-slate-400 mt-1">
                      Enjoy a convenient home service experience.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="text-blue-400 shrink-0" size={22} />
                  <div>
                    <h4 className="font-semibold">Easy Communication</h4>
                    <p className="text-sm text-slate-400 mt-1">
                      Share your details and service requirements.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100" data-aos="fade-left">
              <h3 className="text-xl font-bold text-slate-900">
                Need Help Choosing?
              </h3>

        <div className="w-full h-50 mb-1 rounded-xl overflow-hidden mt-6">
          <Image
          src="/images/contact3.jpg"
          alt="Get Your Service"
          width={500}
          height={500}
          className="w-full h-48 object-cover rounded-xl"
          />
        </div>

              <p className="text-slate-600 leading-7 mt-6">
                Explore our services to find the right solution
                for your home.
              </p>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-blue-600 font-bold mt-5 hover:gap-4 transition-all"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
