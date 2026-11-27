import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Phone, 
  Flame, 
  Award, 
  Leaf, 
  Mountain, 
  Layers,
  ChevronRight,
  ShoppingBag,
  ExternalLink,
  Sun
} from 'lucide-react';
import { useLanguage, translations } from '../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const fallbackHome = translations.en?.home || {};
  const currentHome = t?.home || {};
  const home = { ...fallbackHome, ...currentHome };

  const [sloganIndex, setSloganIndex] = useState(0);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  // Slogans can be [{ head, sub }] or [{ line1, line2 }]
  const rawSlogans = (home.slogans && home.slogans.length > 0) ? home.slogans : [
    { line1: 'Har Chutki Mein', line2: 'Swarnim Mehek' },
    { line1: 'Sacred Soil.', line2: 'Unbroken Purity.' },
    { line1: 'Ancient Stone-Pounded.', line2: 'Royal Aroma.' }
  ];

  const slogans = rawSlogans.map(s => ({
    head: s.head || (s.line1 && s.line2 ? `${s.line1} ${s.line2}` : (s.line1 || 'Sacred Kandhamal Spices')),
    sub: s.sub || home.description || 'Export-grade single-origin spices harvested from 900m high-altitude tribal soils in Kandhamal, Odisha.'
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setSloganIndex((prev) => (prev + 1) % slogans.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [slogans.length]);

  const activeSlogan = slogans[sloganIndex] || slogans[0];

  // 3D Tilt interaction for terroir card
  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    setCardTilt({ x: -(y / card.height) * 12, y: (x / card.width) * 12 });
  };

  const handleMouseLeave = () => {
    setCardTilt({ x: 0, y: 0 });
  };

  // Metrics
  const metrics = home.metrics || {
    curcuminVal: '5.2%+',
    curcuminLabel: 'High Curcumin',
    giVal: 'GI #610',
    giLabel: 'Odisha Certified',
    heatVal: '<35°C',
    heatLabel: 'Cold Stone-Ground'
  };

  // Credentials cards
  const credentialsCards = home.credentials?.cards || [
    {
      title: 'GI-Tagged Kandhamal Terroir',
      desc: 'Registered under Geographical Indication Registry No. 610. Cultivated in chemical-free tribal mountain soils with over 5.2% natural curcumin.'
    },
    {
      title: 'Low-Temperature Stone Pounding',
      desc: 'Industrial high-RPM pulverizers exceed 80°C, stripping spices of delicate volatile oils. Our traditional slow stone-pounding stays below 35°C.'
    },
    {
      title: 'Zero Chemical Adulteration',
      desc: 'Export-grade purity verified: free from lead chromate, chalk, starch, Sudan Red, or synthetic dyes. 100% natural and trademarked.'
    }
  ];

  // Signature products
  const signatureItems = home.productsSection?.items || [
    {
      name: 'Kandhamal Haldi (Turmeric)',
      tagline: 'GI-Tagged • 5.2% High Curcumin',
      desc: 'Golden medicinal turmeric harvested from organic tribal soil in the Eastern Ghats. Cold stone-pounded for peak aroma and health potency.',
      badge: 'GI Tag #610',
      price: '₹140',
      weight: '200g',
      img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Royal Shrikhetra Garam Masala',
      tagline: '16 Sacred Whole Spices',
      desc: 'Ancient temple blend of green cardamom, star anise, mace, cinnamon, and cloves. Cold-crushed to preserve delicate fragrant esters.',
      badge: 'Signature Blend',
      price: '₹180',
      weight: '150g',
      img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Smoked Sun-Cured Red Chilli',
      tagline: 'Natural Deep Red • Medium Heat',
      desc: 'Slow sun-cured on woven bamboo mats in the hills. Naturally rich in aroma with zero artificial coloring agents or Sudan Red.',
      badge: 'Zero Additives',
      price: '₹130',
      weight: '200g',
      img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-[#070b09] text-white pt-24 pb-20 overflow-hidden relative">
      {/* High-contrast Ambient Backdrops */}
      <div className="absolute top-8 left-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[550px] h-[550px] bg-emerald-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Slogans & Badges */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* GI Tag Registry Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-transparent border border-amber-500/35 text-amber-300 text-xs font-semibold tracking-wider uppercase shadow-sm"
            >
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{home.badge || 'Geographical Indication (GI) Registered • Kandhamal, Odisha'}</span>
            </motion.div>

            {/* Dynamic Slogan Cycling Header */}
            <div className="min-h-[140px] sm:min-h-[160px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sloganIndex + activeSlogan.head}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.45 }}
                  className="space-y-3"
                >
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.15]">
                    {activeSlogan.head}
                  </h1>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {activeSlogan.sub}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slogan Progress Dots */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-1">
              {slogans.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSloganIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    sloganIndex === idx ? 'w-8 bg-amber-400' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/products"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-black font-bold text-sm tracking-wide shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 group transform active:scale-95 transition-all cursor-pointer"
              >
                <span>{home.exploreBtn || 'Explore Our Spices'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold!%20I%20would%20like%20to%20order%20single-estate%20spices."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#0f1712] hover:bg-[#15221a] text-white border border-amber-500/30 hover:border-amber-400 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{home.whatsappBtn || 'Order on WhatsApp'}</span>
              </a>
            </div>

            {/* Quality Stats Bar */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-amber-400 font-mono">
                  {metrics.curcuminVal}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400">{metrics.curcuminLabel}</span>
              </div>
              <div className="text-center lg:text-left border-x border-white/10 px-3">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-emerald-400 font-mono">
                  {metrics.giVal}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400">{metrics.giLabel}</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-yellow-300 font-mono">
                  {metrics.heatVal}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400">{metrics.heatLabel}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Terroir Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{
                rotateX: cardTilt.x,
                rotateY: cardTilt.y
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ perspective: 1000, transformStyle: "preserve-3d" }}
              className="w-full max-w-md rounded-3xl bg-gradient-to-br from-[#121c16] via-[#0d1611] to-[#070b09] border border-amber-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden group"
            >
              {/* Corner Watermark */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none" />

              {/* Top Tag */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono uppercase text-emerald-300 font-semibold tracking-wider">
                    Highland Terroir
                  </span>
                </div>
                <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-md border border-amber-500/30 font-bold">
                  GI-610 Certified
                </span>
              </div>

              {/* Showcase Image with Gold Frame */}
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video sm:aspect-square bg-[#050806] border border-amber-500/20 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80"
                  alt="Pure Kandhamal Turmeric Rhizome"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1611] via-transparent to-transparent" />
                
                {/* Floating Curcumin Pill */}
                <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-amber-500/40 flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs font-bold text-amber-300 font-mono">5.2% Active Curcumin</span>
                </div>
              </div>

              {/* Terroir Specification Bullets */}
              <div className="space-y-2.5 text-xs text-gray-300">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <Mountain className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>900m Misty Eastern Ghats Altitude</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Harvested by 1,200+ Indigenous Kui Families</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <Layers className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                  <span>Cold Stone-Pounded Under 35°C</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Zero Lead Chromate • Zero Sudan Red</span>
                </div>
              </div>

              {/* Direct Card Action */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <Link to="/products" className="text-amber-400 font-semibold hover:underline flex items-center gap-1">
                  <span>View All Products</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold!%20I%20want%20to%20order%20Kandhamal%20Turmeric."
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 transition-all font-medium"
                >
                  Quick Order
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Sovereign Standard Credentials Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{home.credentials?.tag || 'The Sovereign Standard'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-3">
            {home.credentials?.title || 'Purity That Represents India Worldwide'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {credentialsCards.map((card, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-gradient-to-b from-[#0f1712] to-[#0a100d] border border-amber-500/20 hover:border-amber-400/40 transition-all shadow-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-3">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Spices Showcase Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{home.productsSection?.tag || 'Hand-Pounded Collection'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
              {home.productsSection?.title || 'Our Signature Spices'}
            </h2>
          </div>
          <Link
            to="/products"
            className="text-amber-400 hover:text-amber-300 font-semibold text-sm flex items-center gap-1.5 transition-colors"
          >
            <span>View All Spices</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {signatureItems.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-gradient-to-b from-[#121c16] to-[#0a100d] border border-amber-500/20 hover:border-amber-400/50 transition-all p-6 flex flex-col justify-between group shadow-xl hover:-translate-y-1"
            >
              <div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#050806] border border-white/5 relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 rounded-md text-[10px] font-mono text-amber-400 border border-amber-500/30">
                    {item.badge}
                  </div>
                </div>

                <h3 className="text-lg font-serif font-bold text-white group-hover:text-amber-400 transition-colors mb-1">
                  {item.name}
                </h3>
                <p className="text-xs text-amber-300/80 font-medium mb-3">
                  {item.tagline}
                </p>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-xl font-bold text-white font-mono">{item.price}</span>
                  <span className="text-xs text-gray-500 ml-1">/ {item.weight}</span>
                </div>
                <a
                  href={`https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold!%20I%20would%20like%20to%20order%20${encodeURIComponent(item.name)}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md hover:from-amber-400 hover:to-yellow-400 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Export & Bulk Banner Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#121c16] via-[#0e1713] to-[#080d0a] border border-amber-500/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sun className="w-3.5 h-3.5" />
              <span>{home.exportBanner?.tag || 'Domestic Delivery & International Export Inquiries'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {home.exportBanner?.title || 'Bring Sacred Odisha Aroma into Your Kitchen'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {home.exportBanner?.desc || 'Connect directly with our dispatch team on WhatsApp for retail packs, gift combos, or international bulk export documentation.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <a
              href="https://wa.me/919348678951?text=Hello%20Shrikhetra%20Gold!%20I%20want%20to%20place%20an%20order%20or%20bulk%20inquiry."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-xs sm:text-sm hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>{home.exportBanner?.whatsappBtn || 'Direct Order on WhatsApp'}</span>
            </a>
            <Link
              to="/about"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0a100d] border border-amber-500/40 text-amber-300 hover:text-white font-semibold text-xs sm:text-sm hover:bg-amber-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{home.exportBanner?.aboutBtn || 'Explore Our Heritage Story'}</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
