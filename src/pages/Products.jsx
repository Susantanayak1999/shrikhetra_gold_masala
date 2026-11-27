import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  ShoppingBag, 
  Eye, 
  X, 
  Check, 
  Award, 
  Flame, 
  Sparkles, 
  Filter,
  Phone,
  FileText
} from 'lucide-react';
import { useLanguage, translations } from '../context/LanguageContext';

const DEFAULT_PRODUCTS_LIST = [
  {
    id: 'kandhamal-haldi',
    category: 'turmeric',
    categoryLabel: 'Turmeric (Haldi)',
    name: 'Kandhamal Haldi (Pure Turmeric)',
    tagline: 'GI Tag #610 • 5.2% – 5.8% Natural Curcumin',
    desc: 'Export-grade single-estate turmeric cultivated in the mist-veiled laterite soils of Kandhamal at 900m altitude. Cold stone-pounded below 35°C to preserve vital curative aromatics.',
    price: '₹140',
    weight: '200g / 500g / 1kg',
    curcumin: '5.2% - 5.8% Curcumin',
    badge: 'GI Tag #610',
    badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
    origin: 'Daringbadi & Balliguda, Kandhamal (900m MSL)',
    processing: 'Vedic Cold Stone Pounding (<35°C)',
    shelfLife: '18 Months from micro-batch milling',
    puritySpecs: 'Lead chromate: 0.00% • Sudan red: Negative • Volatile oil: 3.6%',
    img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'royal-garam-masala',
    category: 'garam',
    categoryLabel: 'Garam Masala & Blends',
    name: 'Royal Shrikhetra Garam Masala',
    tagline: '16 Whole Sacred Spices • Ancient Temple Recipe',
    desc: 'A transcendent culinary master blend composed of whole green cardamom, royal mace, star anise, wild cinnamon, nutmeg, and slow-roasted Malabar cloves.',
    price: '₹180',
    weight: '150g / 350g',
    curcumin: 'Aroma Index 98/100',
    badge: '16 Whole Spices',
    badgeColor: 'border-orange-500/40 text-orange-300 bg-orange-500/10',
    origin: 'Puri Sacred Temple Heritage Blend',
    processing: 'Micro-batch Hand-Roasted & Coarse Stone Ground',
    shelfLife: '12 Months',
    puritySpecs: 'Zero starch fillers • Zero synthetic fragrance oils',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kandhamal-chilli',
    category: 'chilli',
    categoryLabel: 'Sun-Cured Chilli',
    name: 'Smoked Sun-Cured Red Chilli',
    tagline: 'Bamboo-Mat Sun Dried • Zero Sudan Red',
    desc: 'Slow sun-cured over 18 days on elevated bamboo mats in tribal forest valleys. Delivers radiant natural amber-red hue with warm, balanced smokiness without chemical colorants.',
    price: '₹130',
    weight: '200g / 500g',
    curcumin: 'Natural Heat • 0% Dyes',
    badge: 'Zero Sudan Red',
    badgeColor: 'border-red-500/40 text-red-300 bg-red-500/10',
    origin: 'Highland Forest Clearings, Kandhamal',
    processing: 'Solar Sun Cured & Coarse Pestle Crushed',
    shelfLife: '12 Months',
    puritySpecs: 'Sudan I, II, III, IV: Negative • Aflatoxin: <4 ppb',
    img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'native-coriander',
    category: 'coriander',
    categoryLabel: 'Coriander & Seeds',
    name: 'Native Aromatic Coriander (Dhaniya)',
    tagline: 'Small Indigenous Seed • High Volatile Terpenes',
    desc: 'Indigenous rainforest variety with exceptionally small seeds and concentrated citrus floral aromatics. Cold-crushed coarse texture brings unmistakable body to curries.',
    price: '₹110',
    weight: '200g / 500g',
    curcumin: 'High Essential Oil',
    badge: 'Heritage Crop',
    badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
    origin: 'Phulbani Organic Tribal Collective, Odisha',
    processing: 'Low-RPM Frictionless Milling',
    shelfLife: '12 Months',
    puritySpecs: 'Moisture <8% • Total ash <6% • 100% Raw botanical',
    img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'whole-cumin',
    category: 'whole',
    categoryLabel: 'Whole Spices',
    name: 'Single-Estate Whole Cumin (Jeera)',
    tagline: '99.8% Hand-Sorted Purity • Rich Earthy Terpene',
    desc: 'Sun-dried bold golden-brown cumin seeds hand-sorted by tribal women collectives. Offers an intensely sweet, earthy warmth when bloomed in hot desi ghee or mustard oil.',
    price: '₹160',
    weight: '200g / 500g',
    curcumin: 'High Cuminaldehyde',
    badge: 'Hand-Sorted',
    badgeColor: 'border-yellow-500/40 text-yellow-300 bg-yellow-500/10',
    origin: 'Eastern Ghats Highland Foothills',
    processing: 'Double Hand-Cleaned & Solar Desiccated',
    shelfLife: '24 Months',
    puritySpecs: 'Foreign matter: <0.1% • Insect damage: Nil',
    img: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sabji-masala',
    category: 'garam',
    categoryLabel: 'Garam Masala & Blends',
    name: 'Heritage Shrikhetra Sabji Masala',
    tagline: '12 Roasted Spices • Everyday Kitchen Master Blend',
    desc: 'Carefully roasted blend formulated specifically for wholesome homestyle vegetable gravies and dals. Features roasted cumin, coriander, fenugreek, dry ginger, and black pepper.',
    price: '₹125',
    weight: '150g / 350g',
    curcumin: 'Balanced Savory Blend',
    badge: '12 Spices',
    badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
    origin: 'Odisha Traditional Gharana Recipe',
    processing: 'Gentle Stone-Crushed Blend',
    shelfLife: '12 Months',
    puritySpecs: 'Zero preservatives • Zero artificial taste enhancers',
    img: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sambar-dal-masala',
    category: 'garam',
    categoryLabel: 'Garam Masala & Blends',
    name: 'Puri Mahaprasad Sambar & Dal Masala',
    tagline: 'Temple Fragrance • Roasted Curry Leaf & Asafoetida',
    desc: 'Infused with roasted wild curry leaves, roasted split lentils, and natural crystal hing. Produces the deeply soothing temple aroma reminiscent of Puri holy feasts.',
    price: '₹145',
    weight: '150g',
    curcumin: 'Sacred Temple Notes',
    badge: 'Temple Recipe',
    badgeColor: 'border-yellow-500/40 text-yellow-300 bg-yellow-500/10',
    origin: 'Grand Road Culinary Tradition, Puri',
    processing: 'Slow Stone Mortar Blend',
    shelfLife: '12 Months',
    puritySpecs: 'Naturally aromatic • 100% Vegetarian pure ingredients',
    img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'black-pepper',
    category: 'whole',
    categoryLabel: 'Whole Spices',
    name: 'Highland Black Pepper (Kala Mirch)',
    tagline: '7.1% High Piperine • Rainforest Canopy Crop',
    desc: 'Vigorous bold black peppercorns grown on silver oak canopy shade trees in Kandhamal rainforest valleys. High piperine delivers instant bold pungent heat and clinical efficacy.',
    price: '₹220',
    weight: '150g / 350g',
    curcumin: '7.1% High Piperine',
    badge: 'Canopy Harvest',
    badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
    origin: 'Kandhamal Dense Forest Valleys',
    processing: 'Single-Tree Hand Harvested & Sun Cured',
    shelfLife: '24 Months',
    puritySpecs: 'Light berry: <2% • Pinheads: 0%',
    img: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Products() {
  const { t } = useLanguage();
  const fallbackProducts = translations.en?.products || {};
  const currentProducts = t?.products || {};
  const products = { ...fallbackProducts, ...currentProducts };

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filterOptions = [
    { id: 'all', label: 'All Products' },
    { id: 'turmeric', label: 'Kandhamal Haldi' },
    { id: 'garam', label: 'Garam Masala & Blends' },
    { id: 'chilli', label: 'Sun Chilli' },
    { id: 'coriander', label: 'Coriander' },
    { id: 'whole', label: 'Whole Spices' }
  ];

  const filteredItems = DEFAULT_PRODUCTS_LIST.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const handleOrderWhatsApp = (item) => {
    const text = encodeURIComponent(
      `*SHRIKHETRA GOLD MASALA - PRODUCT ORDER*\n\n` +
      `Product: *${item.name}*\n` +
      `Weight/Pack: *${item.weight}*\n` +
      `Price: *${item.price}*\n` +
      `GI Status: *${item.badge}*\n\n` +
      `Please confirm stock availability and shipping timeline to my address.`
    );
    window.open(`https://wa.me/919348678951?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#070b09] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-600/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Award className="w-4 h-4 text-amber-400" />
            <span>{products.badge || 'ROYAL KANDHAMAL COLLECTION'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            {products.title || 'Export-Grade Single-Estate Spices'}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {products.subtitle || 'Cold stone-ground below 38°C to retain natural volatile curcumin oils, sacred aroma, and deep sunlit color.'}
          </p>

          {/* Quick GI Tag Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6 text-xs text-amber-300 font-mono">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
              GI Tag #610 Verified
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              5.2% - 5.8% Natural Curcumin
            </span>
            <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
              Cold Stone Ground &lt; 35°C
            </span>
          </div>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {filterOptions.map((filter) => {
            const isSelected = activeFilter === filter.id;
            const count = filter.id === 'all' 
              ? DEFAULT_PRODUCTS_LIST.length 
              : DEFAULT_PRODUCTS_LIST.filter(i => i.category === filter.id).length;

            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-bold shadow-lg shadow-amber-500/25 scale-[1.02]'
                    : 'bg-[#121c16] text-gray-300 hover:text-white border border-white/5 hover:border-amber-500/30'
                }`}
              >
                <span>{filter.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-gray-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl bg-gradient-to-b from-[#121c16] to-[#0a100d] border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 p-5 flex flex-col justify-between group shadow-xl hover:-translate-y-1.5"
            >
              <div>
                {/* Image Frame */}
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-[#050806] border border-white/5 relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border border-amber-500/30 text-amber-300">
                    {item.badge}
                  </div>
                </div>

                {/* Card Top Pill */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${item.badgeColor}`}>
                    {item.curcumin}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 font-mono">
                    <Check className="w-3.5 h-3.5" />
                    100% Pure
                  </span>
                </div>

                {/* Product Name & Tagline */}
                <h3 className="text-base font-serif font-bold text-white group-hover:text-amber-400 transition-colors mb-1 leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs text-amber-300/80 font-medium mb-2.5 line-clamp-1">
                  {item.tagline}
                </p>
                <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-3">
                  {item.desc}
                </p>
              </div>

              {/* Price & Actions */}
              <div className="pt-3 border-t border-white/5">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <span className="text-xl font-bold text-white font-mono">{item.price}</span>
                    <span className="text-[11px] text-gray-400 ml-1">/ {item.weight.split('/')[0].trim()}</span>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer font-medium"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lab Specs</span>
                  </button>
                </div>

                <button
                  onClick={() => handleOrderWhatsApp(item)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-98"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Laboratory Specs Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#0d1611] border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-white p-1.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                GI Tag No. 610 Quality Standard
              </div>

              <h2 className="text-2xl font-serif font-bold text-white mb-1.5">
                {selectedProduct.name}
              </h2>
              <p className="text-xs text-amber-300 mb-6 font-medium">
                {selectedProduct.tagline}
              </p>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 flex justify-between gap-4">
                  <span className="text-gray-400 shrink-0">Geographic Origin:</span>
                  <span className="text-white font-medium text-right">{selectedProduct.origin}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 flex justify-between gap-4">
                  <span className="text-gray-400 shrink-0">Milling Process:</span>
                  <span className="text-white font-medium text-right">{selectedProduct.processing}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 flex justify-between gap-4">
                  <span className="text-gray-400 shrink-0">Active Potency:</span>
                  <span className="text-amber-400 font-bold font-mono">{selectedProduct.curcumin}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 flex justify-between gap-4">
                  <span className="text-gray-400 shrink-0">Purity Verification:</span>
                  <span className="text-emerald-400 font-medium text-right">{selectedProduct.puritySpecs}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 flex justify-between gap-4">
                  <span className="text-gray-400 shrink-0">Shelf Life:</span>
                  <span className="text-white font-medium">{selectedProduct.shelfLife}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-xl text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleOrderWhatsApp(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
