import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// YouTube SVG Icon
const YouTubeIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

// Instagram SVG Icon
const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// WhatsApp SVG Icon
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function FloatingSocialBot() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const bot = t?.socialBot || {
    badge: 'Follow & Connect',
    sub: 'Official handles for farm videos, recipes & live dispatch',
    waLabel: 'WhatsApp Chat',
    waSub: '+91 93486 78951 • Instant reply',
    ytLabel: 'YouTube Channel',
    ytSub: '@LuckySinghjourney • Watch Heritage Stories',
    igLabel: 'Instagram Feed',
    igSub: '@shrikhetragoldmasala51 • Daily updates'
  };

  return (
    // Set z-40 so it stays under the mobile navbar drawer (which is z-[70])
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-3.5 w-80 sm:w-96 rounded-2xl bg-[#09130c]/98 backdrop-blur-2xl border border-amber-500/40 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-white"
          >
            {/* Header with Emerald live indicator and Golden badge */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-amber-300">
                  {bot.badge}
                </h4>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <p className="text-xs text-zinc-300 mb-4 font-light leading-relaxed">
              {bot.sub}
            </p>

            <div className="space-y-2.5">
              {/* WhatsApp Item */}
              <a
                href="https://wa.me/919348678951?text=Namaste%20Shrikhetra%20Gold%20Masala,%20I%20want%20to%20order"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/35 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#22c55e] text-zinc-950 flex items-center justify-center shadow-md">
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-emerald-300 transition-colors">
                      {bot.waLabel}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">{bot.waSub}</span>
                  </div>
                </div>
                <ExternalLink size={13} className="text-emerald-400 opacity-60 group-hover:opacity-100" />
              </a>

              {/* YouTube Channel Item (Direct to @LuckySinghjourney) */}
              <a
                href="https://www.youtube.com/@LuckySinghjourney"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FF0000] text-white flex items-center justify-center shadow-md">
                    <YouTubeIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-red-300 transition-colors">
                      {bot.ytLabel}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">{bot.ytSub}</span>
                  </div>
                </div>
                <ExternalLink size={13} className="text-red-400 opacity-60 group-hover:opacity-100" />
              </a>

              {/* Instagram Item */}
              <a
                href="https://www.instagram.com/shrikhetragoldmasala51"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/35 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#C13584] text-white flex items-center justify-center shadow-md">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-pink-300 transition-colors">
                      {bot.igLabel}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">{bot.igSub}</span>
                  </div>
                </div>
                <ExternalLink size={13} className="text-pink-400 opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button: Radiant Ember Saffron Gradient */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-zinc-950 font-bold text-xs shadow-[0_8px_30px_rgba(245,158,11,0.5)] border border-amber-300 hover:shadow-[0_12px_40px_rgba(245,158,11,0.7)] transition-all cursor-pointer"
      >
        <div className="relative">
          <Sparkles size={16} className="text-zinc-950 fill-zinc-950" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-600 animate-ping" />
        </div>
        <span className="tracking-wide font-bold">Follow Us</span>
      </motion.button>
    </div>
  );
}
