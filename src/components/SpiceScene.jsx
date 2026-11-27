import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { Award, Sparkles, Flame, Shield, ArrowUpRight } from 'lucide-react'

const spiceAromas = [
  {
    id: 'haldi',
    title: 'Kandhamal Haldi',
    badge: 'GI Tag #610',
    curcumin: '5.2%',
    aromaScore: 98,
    volatileOil: '3.4%',
    harvest: 'Highland Tribals',
    color: '#F59E0B',
    accentGlow: 'rgba(245, 158, 11, 0.4)',
    img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
    desc: 'Deep orange-gold medicinal turmeric from 900m altitude. Cold stone-pounded.'
  },
  {
    id: 'garam-masala',
    title: 'Royal Garam Masala',
    badge: '16 Whole Spices',
    curcumin: 'Royal Temple',
    aromaScore: 96,
    volatileOil: '4.1%',
    harvest: 'Slow Sun-Cured',
    color: '#D97706',
    accentGlow: 'rgba(217, 119, 6, 0.4)',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    desc: 'Vedic master-blend of whole green cardamom, star anise, mace and cloves.'
  },
  {
    id: 'chilli',
    title: 'Kandhamal Sun Chilli',
    badge: 'Zero Sudan Red',
    curcumin: 'Natural Heat',
    aromaScore: 92,
    volatileOil: '2.8%',
    harvest: 'Naturally Smoked',
    color: '#DC2626',
    accentGlow: 'rgba(220, 38, 38, 0.4)',
    img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    desc: 'Sun-cured on woven bamboo mats. Rich smoky warmth with zero chemical colorants.'
  }
]

export default function InteractiveSpiceShowcase() {
  const [activeSpice, setActiveSpice] = useState(spiceAromas[0])
  const cardRef = useRef(null)
  const mandalaRef = useRef(null)
  const floatingBadge1 = useRef(null)
  const floatingBadge2 = useRef(null)

  // GSAP continuous floating animations for badges and mandala
  useEffect(() => {
    // 1. Continuous slow rotation of sacred mandala ring
    const mandalaTween = gsap.to(mandalaRef.current, {
      rotation: 360,
      duration: 50,
      repeat: -1,
      ease: 'none'
    })

    // 2. Sinusoidal zero-gravity floating badges
    const float1 = gsap.to(floatingBadge1.current, {
      y: -12,
      x: 6,
      rotation: 3,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    const float2 = gsap.to(floatingBadge2.current, {
      y: 10,
      x: -6,
      rotation: -2,
      duration: 3.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.5
    })

    return () => {
      mandalaTween.kill()
      float1.kill()
      float2.kill()
    }
  }, [])

  // 3D Card Tilt with GSAP mouse tracking
  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(cardRef.current, {
      rotationY: x * 0.04,
      rotationX: -y * 0.04,
      transformPerspective: 900,
      ease: 'power1.out',
      duration: 0.5
    })
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, {
      rotationY: 0,
      rotationX: 0,
      ease: 'power2.out',
      duration: 0.8
    })
  }

  return (
    <div 
      className="relative w-full max-w-lg mx-auto py-4 select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Mandala & Sacred Golden Orbit */}
      <div 
        ref={mandalaRef} 
        className="absolute -inset-10 pointer-events-none opacity-25 flex items-center justify-center"
      >
        <svg viewBox="0 0 400 400" className="w-[125%] h-[125%] stroke-amber-400 fill-none">
          <circle cx="200" cy="200" r="185" strokeWidth="0.8" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="150" strokeWidth="1" opacity="0.6" />
          <circle cx="200" cy="200" r="115" strokeWidth="0.5" strokeDasharray="8 8" />
          {/* Sacred 8-pointed star geometry */}
          {[0, 45, 90, 135].map((angle, i) => (
            <line 
              key={i} 
              x1="200" y1="25" x2="200" y2="375" 
              strokeWidth="0.5" 
              transform={`rotate(${angle} 200 200)`} 
            />
          ))}
        </svg>
      </div>

      {/* Floating Pill Tag 1 (Top Left) */}
      <div 
        ref={floatingBadge1}
        className="absolute -top-3 -left-2 z-20 px-3.5 py-1.5 rounded-full bg-[#0d1610]/95 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-semibold shadow-2xl flex items-center gap-1.5"
      >
        <Sparkles size={13} className="text-amber-400" />
        <span>Kandhamal GI Certified</span>
      </div>

      {/* Floating Pill Tag 2 (Bottom Right) */}
      <div 
        ref={floatingBadge2}
        className="absolute -bottom-3 -right-2 z-20 px-3.5 py-1.5 rounded-full bg-[#0d1610]/95 backdrop-blur-md border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-2xl flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>Cold Stone Pounded &lt;35°C</span>
      </div>

      {/* Main 3D Interactive Card Frame */}
      <div 
        ref={cardRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative rounded-3xl bg-gradient-to-b from-[#111c14] to-[#0a120c] p-6 border border-amber-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_30px_70px_rgba(245,158,11,0.2)]"
      >
        {/* Subtle Ambient Glow Behind Card */}
        <div 
          className="absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
          style={{ background: activeSpice.accentGlow }}
        />

        {/* Card Header Strip */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-amber-500/15">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeSpice.color }} />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-200/80">
              Single-Estate Provenance
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-bold text-amber-300">
            {activeSpice.badge}
          </span>
        </div>

        {/* Dynamic Image with Vignette & Zoom */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black mb-5 border border-amber-500/20 shadow-inner">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSpice.id}
              src={activeSpice.img}
              alt={activeSpice.title}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1610] via-transparent to-transparent opacity-90" />
          
          <div className="absolute bottom-3 left-3 bg-[#0a110c]/90 backdrop-blur-md px-3 py-1 rounded-xl border border-amber-500/30 text-[11px] text-amber-200 font-semibold flex items-center gap-1.5">
            <Award size={13} className="text-amber-400" />
            <span>Tribal Heritage Harvest</span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mb-5 space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif font-bold text-white tracking-tight">
              {activeSpice.title}
            </h3>
            <span className="text-xs text-amber-400/90 font-mono font-semibold">
              {activeSpice.harvest}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {activeSpice.desc}
          </p>
        </div>

        {/* Dynamic Live Aroma Breakdown */}
        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-[#09100a] border border-amber-500/15 mb-5 text-center">
          <div>
            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Curcuminoids</span>
            <span className="text-sm sm:text-base font-serif font-bold text-amber-400">{activeSpice.curcumin}</span>
          </div>
          <div>
            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Volatile Oil</span>
            <span className="text-sm sm:text-base font-serif font-bold text-emerald-400">{activeSpice.volatileOil}</span>
          </div>
          <div>
            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Purity Index</span>
            <span className="text-sm sm:text-base font-serif font-bold text-amber-300">{activeSpice.aromaScore}/100</span>
          </div>
        </div>

        {/* Interactive Selector Switcher Pills */}
        <div className="flex items-center gap-2 pt-2 border-t border-amber-500/15">
          {spiceAromas.map((spice) => {
            const isActive = spice.id === activeSpice.id
            return (
              <button
                key={spice.id}
                onClick={() => setActiveSpice(spice)}
                className={`flex-1 py-2 px-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-[#101912] text-zinc-400 hover:text-white hover:bg-white/5 border border-white/5'
                }`}
              >
                {spice.title.split(' ')[0]}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
