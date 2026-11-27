import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, MessageCircle, ChevronRight, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const languagesList = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const { language, setLanguage, t } = useLanguage();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 25);
  });

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Order requested by user: 1. Home, 2. About, 3. Products, 4. Contact
  const navLinks = [
    { to: '/', label: t?.nav?.home || 'Home' },
    { to: '/about', label: t?.nav?.about || 'About Heritage' },
    { to: '/products', label: t?.nav?.products || 'Products' },
    { to: '/contact', label: t?.nav?.contact || 'Contact Us' }
  ];

  const currentLangObj = languagesList.find(l => l.code === language) || languagesList[0];

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#08100b]/95 backdrop-blur-xl border-b border-amber-500/25 shadow-[0_12px_35px_rgba(0,0,0,0.8)]'
            : 'py-5 bg-gradient-to-b from-[#060b08]/95 via-[#060b08]/60 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo with Radiant Ember Glow */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 via-orange-500 to-amber-300 p-[1.5px] shadow-[0_0_20px_rgba(245,158,11,0.4)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.7)] transition-all">
              <div className="w-full h-full rounded-full bg-[#07110a] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-emerald-400 font-serif font-bold text-lg sm:text-xl tracking-tight">Shrikhetra</span>
                <span className="text-amber-400 font-serif font-bold text-lg sm:text-xl tracking-tight">Gold</span>
              </div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-amber-200/80 font-mono font-semibold mt-0.5">
                {t?.nav?.tagline || 'AUTHENTIC MASALA'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation in requested order: Home -> About -> Products -> Contact */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0c1810]/85 px-6 py-2 rounded-full border border-amber-500/25 shadow-inner">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 rounded-full ${
                    isActive
                      ? 'text-amber-300 font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-glow"
                        className="absolute inset-0 bg-gradient-to-r from-amber-500/25 via-orange-500/25 to-amber-500/25 rounded-full border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.35)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Header Area: Language Switcher Dropdown & WhatsApp CTA */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Desktop Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d1a11] border border-amber-500/35 text-amber-300 text-xs font-semibold hover:border-amber-400 hover:text-white transition-all shadow-md cursor-pointer"
              >
                <Globe size={14} className="text-amber-400" />
                <span>{currentLangObj.native}</span>
                <ChevronDown size={13} className={`transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-40 rounded-2xl bg-[#09140c]/98 border border-amber-500/35 p-1.5 shadow-2xl z-50 backdrop-blur-xl"
                  >
                    {languagesList.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          language === lang.code
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold shadow-sm'
                            : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{lang.native}</span>
                        <span className="text-[10px] opacity-70 uppercase font-mono">{lang.code}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Vibrant WhatsApp CTA Button */}
            <a
              href="https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold,%20I%20would%20like%20to%20order%20spices."
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider shadow-[0_4px_18px_rgba(245,158,11,0.35)] hover:shadow-[0_6px_25px_rgba(245,158,11,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <MessageCircle size={15} className="fill-zinc-950" />
              <span>{t?.nav?.orderWhatsApp || 'Order on WhatsApp'}</span>
            </a>
          </div>

          {/* Mobile Right Bar: Language Pill + Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-[#0e1b12] border border-amber-500/40 text-amber-300 text-xs rounded-full px-2.5 py-1.5 focus:outline-none cursor-pointer"
            >
              {languagesList.map((l) => (
                <option key={l.code} value={l.code} className="bg-[#09140c] text-white">
                  {l.native}
                </option>
              ))}
            </select>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0d1a11] border border-amber-500/35 text-amber-300 hover:text-white transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* Redesigned, High-Z-Index Mobile Drawer (z-[70] so it never collides with floating bot) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] md:hidden bg-[#070d09]/98 backdrop-blur-2xl flex flex-col justify-between p-6 pb-8 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-serif font-bold text-lg">Shrikhetra</span>
                <span className="text-amber-400 font-serif font-bold text-lg">Gold Masala</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-[#102015] border border-amber-500/40 text-amber-400 flex items-center justify-center transition-colors hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Language Chooser Grid (Refined pill style with glowing borders) */}
            <div className="pt-4">
              <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-widest block mb-2.5 flex items-center gap-1.5">
                <Globe size={13} className="text-amber-400" />
                Select Language / ଭାଷା ବାଛନ୍ତୁ:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {languagesList.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 border-amber-300 font-bold shadow-md shadow-amber-500/25'
                          : 'bg-[#0f1b13] text-zinc-300 border-white/10 hover:border-amber-500/30'
                      }`}
                    >
                      <span>{lang.native}</span>
                      <span className={`text-[10px] uppercase font-mono ${isSelected ? 'text-zinc-900' : 'text-zinc-500'}`}>
                        {lang.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Nav Links: EXACT ORDER (1. Home, 2. About Heritage, 3. Products, 4. Contact Us) */}
            <div className="flex flex-col gap-2 my-auto py-5">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 border-amber-400/50 text-amber-300 font-bold shadow-sm'
                        : 'border-white/5 bg-[#0a140d]/60 text-zinc-200 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <span className="text-base font-serif tracking-wide">{label}</span>
                  <ChevronRight size={17} className="text-amber-400" />
                </NavLink>
              ))}
            </div>

            {/* Mobile Footer WhatsApp Order */}
            <div className="pt-4 border-t border-amber-500/20">
              <a
                href="https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold,%20I%20would%20like%20to%20order%20spices."
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-zinc-950 font-bold text-sm shadow-[0_4px_20px_rgba(245,158,11,0.4)] active:scale-95 transition-all"
              >
                <MessageCircle size={18} className="fill-zinc-950" />
                <span>{t?.nav?.orderWhatsApp || 'Order on WhatsApp'}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
