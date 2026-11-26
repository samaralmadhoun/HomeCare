"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Booking", href: "/booking" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

return (

    <nav className="sticky bg-white shadow-sm top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">

        <div className="w-10 h-10 rounded-xl overflow-hidden">
            <Image
            src="/images/logo.png"
            alt="HomeCare Logo"
            width={40}
            height={42}
            className="w-full h-full object-contain"
            />
        </div>
            <span className="text-xl md:text-2xl font-bold text-gray-800">
                Home<span className="text-blue-600">Care</span>
            </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-7 ">
            { navLinks.map((link) => (

            <Link
            key={link.name}
            href={link.href}
            className={`font-medium transition ${
            pathname === link.href ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
            }`}
            >

            {link.name}
            </Link>
            ))}
        </div>

        {/* Booking Button */}
        <Link
        href="/booking"
        className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
        >
            Book a Service
        </Link>

        {/* Mobile Menu Button */}
        <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800 text-3xl"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
        >

        {menuOpen ? "X" : "☰"}
        </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 py-5 flex flex-col gap-7">
            {navLinks.map((link) => (
            <Link
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={`font-medium transition ${
            pathname === link.href ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
            }`}
            >
            {link.name}
            </Link>
            ))}

            <Link
            href="/booking"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-600 text-white text-center py-3 rounded-lg"
            >
            Book a Service
            </Link>
        </div>

    )}
    </nav>
);
}
