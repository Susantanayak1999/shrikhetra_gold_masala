import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { LanguageProvider, useLanguage, translations } from './context/LanguageContext';
import Navbar from './components/Navbar';
import FloatingSocialBot from './components/FloatingSocialBot';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import { Sparkles, Phone, Mail, MapPin, Heart, ShieldCheck} from 'lucide-react';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Custom brand icons (Lucide removed Instagram & Youtube)
const Youtube = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Brand Luxury Footer
function Footer() {
  const { t } = useLanguage();
  const nav = t?.nav || translations.en.nav;
  const contact = t?.contact || translations.en.contact;

  return (
    <footer className="bg-[#050806] border-t border-amber-500/20 text-gray-400 text-xs sm:text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 p-0.5">
                <div className="w-full h-full bg-[#0a100d] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>
              </div>
              <span className="font-serif text-lg font-bold text-white tracking-wide">
                SHRIKHETRA GOLD
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Export-grade single-origin spices harvested from the sacred cloud forests of Kandhamal, Odisha at 900m elevation.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              GI Tag No. 610 Certified
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 text-amber-400">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">{nav.home}</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-amber-400 transition-colors">{nav.products}</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">{nav.about}</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">{nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Official Media Channels */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 text-amber-400">
              Media Channels
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.youtube.com/@LuckySinghjourney"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors"
                >
                  <Youtube className="w-4 h-4 text-red-500 shrink-0" />
                  <span>YouTube: @LuckySinghjourney</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/shrikhetragoldmasala51"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-pink-400 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-500 shrink-0" />
                  <span>Instagram: @shrikhetragoldmasala51</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919348678951"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp: +91 93486 78951</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Heritage Facility Location */}
          <div>
            <h4 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 text-amber-400">
              Heritage Facility
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              {contact.factoryLocation}
            </p>
            <p className="text-xs text-gray-500">
              Direct dispatch from Kandhamal to all major metropolitan hubs & international ports.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Shrikhetra Gold Masala. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 text-gray-400">
            Crafted with sacred devotion in Odisha, India
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#070b09] text-white flex flex-col selection:bg-amber-500 selection:text-black">
        <ScrollToTop />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <FloatingSocialBot />
      </div>
    </LanguageProvider>
  );
}
