
export default function Footer() {
return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto" data-aos="fade-down">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
            <h2 className="text-2xl font-bold mb-4">
                Home<span className="text-blue-400">Care</span>
            </h2>
            <p className="text-slate-400 leading-7">
                Making your home better with trusted
                professionals and reliable services.
            </p>
        </div>

        {/* Quick Links */}
        <div>
            <h3 className="text-lg font-bold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-slate-400">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#how-it-works" className="hover:text-white">How It Works</a></li>
                <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
            </ul>
        </div>

        {/* Services */}
        <div>
            <h3 className="text-lg font-bold mb-5">Our Services</h3>
            <ul className="space-y-3 text-slate-400 ">
                <li>Cleaning</li>
                <li>Maintenance</li>
                <li>Plumbing</li>
                <li>Painting</li>
                <li>Moving</li>
            </ul>
        </div>

        {/* Contact */}
        <div>
            <h3 className="text-lg font-bold mb-5">Contact Us</h3>
            <div className="space-y-3 text-slate-400">
                <p>Email: info@homecare.com</p>
                <p>Phone: +970 000 000 000</p>
                <p>Location: Palestine</p>
            </div>
        </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-6 text-center">
            <p className="text-slate-400 text-sm">
                © 2026 HomeCare. All rights reserved.
            </p>
        </div>

        </div>
    </footer>
);
}
