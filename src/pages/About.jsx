import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mountain, 
  Users, 
  Sparkles, 
  ChevronDown, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Leaf, 
  ArrowRight,
  Sun,
  Layers,
  HeartHandshake,
  Play,
  Volume2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage, translations } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const fallbackAbout = translations.en?.about || {};
  const currentAbout = t?.about || {};
  const about = { ...fallbackAbout, ...currentAbout };

  const [activePillar, setActivePillar] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const pillars = [
    {
      id: 0,
      tag: about.pillar1Tag || 'Elevation: 900 Meters',
      title: about.pillar1Title || 'Highland Sacred Terroir',
      desc: about.pillar1Desc || 'Nourished exclusively by pristine mountain rain streams and mineral-dense red laterite soil in Kandhamal foggy valleys.',
      icon: Mountain,
      borderColor: 'border-amber-500/40',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      stats: [
        { label: 'Altitude', value: '900m+' },
        { label: 'Curcumin', value: '5.2% - 5.8%' },
        { label: 'Soil', value: 'Virgin Laterite' }
      ]
    },
    {
      id: 1,
      tag: about.pillar2Tag || '1,200+ Indigenous Farmers',
      title: about.pillar2Title || 'Tribal Guardians & Fair Trade',
      desc: about.pillar2Desc || 'Direct ethical partnership with Kui and Dongria tribal families. By eliminating middlemen, we honor centuries of chemical-free regenerative farming.',
      icon: Users,
      borderColor: 'border-emerald-500/40',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      stats: [
        { label: 'Tribal Families', value: '1,200+' },
        { label: 'Middlemen', value: '0%' },
        { label: 'Regenerative', value: '100%' }
      ]
    },
    {
      id: 2,
      tag: about.pillar3Tag || 'Frictionless Milling (<35°C)',
      title: about.pillar3Title || 'Ancient Vedic Stone-Pounding',
      desc: about.pillar3Desc || 'Commercial metal mills run at 80°C, scorching delicate volatile oils. We crush our spices using slow stone pestles under 35°C, sealing in therapeutic terpenes.',
      icon: Sparkles,
      borderColor: 'border-orange-500/40',
      badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
      stats: [
        { label: 'Max Temp', value: '< 35°C' },
        { label: 'Aroma Retention', value: '98.4%' },
        { label: 'Method', value: 'Stone Pestle' }
      ]
    }
  ];

  const steps = [
    {
      num: about.step1Num || '01',
      title: about.step1Title || 'Winter Organic Harvest',
      desc: about.step1Desc || 'Hand-dug mature rhizomes harvested by tribal elders during the cold misty Kandhamal mornings.',
      icon: Leaf
    },
    {
      num: about.step2Num || '02',
      title: about.step2Title || 'Bamboo Solar Curing',
      desc: about.step2Desc || 'Slow dried for 14-21 days on clean mountain bamboo mats under open sun, without sulfur fumes.',
      icon: Sun
    },
    {
      num: about.step3Num || '03',
      title: about.step3Title || 'Cold Stone Pounding',
      desc: about.step3Desc || 'Coarse mortar-style stone pounding keeping temperatures strictly below 35°C to preserve aroma.',
      icon: Sparkles
    },
    {
      num: about.step4Num || '04',
      title: about.step4Title || 'Aroma-Lock Multi-Layer Foil',
      desc: about.step4Desc || 'Sealed immediately into oxygen-barrier, light-impervious pouches to preserve fresh garden essence.',
      icon: Layers
    }
  ];

  const faqs = about.faqs || fallbackAbout.faqs || [];

  return (
    <div className="min-h-screen bg-[#070b09] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Award className="w-4 h-4 text-amber-400" />
            <span>{about.badge || 'SACRED TERROIR & TRIBAL HERITAGE'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-5 leading-[1.15]">
            {about.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">
              {about.titleHighlight || 'Kandhamal Spices'}
            </span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            {about.subtitle}
          </p>
        </motion.div>

        {/* ===================== VIDEO SHOWCASE SECTION ===================== */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Play className="w-3.5 h-3.5" />
              <span>From the Highlands</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-3">
              Experience the Sacred Journey
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Watch how pure Kandhamal turmeric is harvested, sun-cured and stone-pounded by tribal families at 900 meters.
            </p>
          </div>

          {/* Video Container */}
          <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl bg-[#0a100d]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b09]/60 via-transparent to-transparent pointer-events-none z-10" />

            <video
              className="w-full h-auto max-h-[70vh] object-cover"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/Turmeric.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Caption bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-5 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-300">
                  <Volume2 className="w-4 h-4" />
                  <span>Stone-pounding & tribal harvest • Kandhamal Highlands</span>
                </div>
                <span className="text-[10px] font-mono text-gray-400 bg-black/50 px-2 py-1 rounded border border-white/10">
                  GI #610
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 mt-4 max-w-2xl mx-auto">
            Filmed on location with Kui tribal families. No artificial lighting or commercial machinery was used.
          </p>
        </motion.section>
        {/* ===================== END VIDEO SECTION ===================== */}

        {/* 3 Pillars Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
            {about.expeditionTitle || 'Three Sacred Pillars of Our Purity'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            {about.expeditionSubtitle || 'Explore how unadulterated spice travels from misty valleys to your kitchen.'}
          </p>
        </div>

        {/* Pillar Switcher Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar.id)}
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-bold shadow-lg shadow-amber-500/25 scale-[1.02]'
                    : 'bg-[#0f1712] text-gray-300 hover:text-white border border-white/5 hover:border-amber-500/30'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-black' : 'text-amber-400'}`} />
                <span>{pillar.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Card */}
        <div className="mb-24">
          <AnimatePresence mode="wait">
            {pillars
              .filter((p) => p.id === activePillar)
              .map((p) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className={`max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#121c16] via-[#0d1611] to-[#070b09] border ${p.borderColor} shadow-2xl relative overflow-hidden`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/10 pb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                          <Icon className="w-7 h-7" />
                        </div>
                        <div>
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-1.5 border ${p.badgeColor}`}>
                            {p.tag}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                            {p.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
                      {p.desc}
                    </p>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                      {p.stats.map((s, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 text-center">
                          <div className="text-lg sm:text-2xl font-mono font-bold text-amber-400">
                            {s.value}
                          </div>
                          <div className="text-[11px] uppercase tracking-wider text-gray-400 mt-1">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>

        {/* 4-Step Parampara Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{about.processTag || 'The Pure Journey'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-3">
              {about.processHeading}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              {about.processSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0f1712] border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-serif font-bold text-amber-400 font-mono">
                        {step.num}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                        <StepIcon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Uncompromised Purity</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quality Standards & Trust Grid */}
        <div className="mb-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#121c16] to-[#0a100d] border border-amber-500/25 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto md:mx-0">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">Geographical Indication GI #610</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Officially protected indigenous biodiversity of Kandhamal, recognized by the Government of India for exceptional medicinal potency.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto md:mx-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">100% Ethical Tribal Sourcing</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Empowering Kui tribal women self-help collectives with fair direct-to-farm payments that support sustainable Himalayan hill agroforestry.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 mx-auto md:mx-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">Laboratory Purity Certified</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Zero chemical polishes, zero lead chromate, zero artificial dyes, and zero preservatives. Tested micro-batches for international export standards.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        {faqs.length > 0 && (
          <div className="max-w-3xl mx-auto mb-20">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{about.faqTag || 'Transparency & Trust'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                {about.faqHeading || 'Frequently Asked Questions'}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#0d1611] border border-amber-500/20 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-amber-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-3">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Closing Banner */}
        <div className="text-center max-w-3xl mx-auto p-10 rounded-3xl bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-500/10 border border-amber-500/30">
          <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-4" />
          <p className="text-lg sm:text-xl font-serif font-bold text-amber-300 italic mb-6">
            "{about.closingQuote || 'Har Chutki Mein Swarnim Mehek — Sacred Purity for Every Indian Kitchen.'}"
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-xs sm:text-sm hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg shadow-amber-500/25 flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Single-Estate Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-[#0f1712] border border-amber-500/40 text-amber-300 hover:text-white font-semibold text-xs sm:text-sm hover:bg-amber-500/10 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Direct Dispatch Inquiry</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}