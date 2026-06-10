import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Play, Star, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
  onAddSeasonalToCart: (seasonalId: string) => void;
}

const SEASONAL_DRINKS = [
  {
    id: 'pumpkin-latte',
    name: 'Pumpkin Spice Latte',
    subtitle: 'Fall Signature Delight',
    description: 'Our signature espresso and steamed milk with the celebrated flavor combination of pumpkin, cinnamon, nutmeg and clove.',
    price: 5.85,
    calories: 390,
    bgGradient: 'from-orange-500/10 to-amber-600/5',
    tagColor: 'bg-orange-500 text-white',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pistachio-brew',
    name: 'Pistachio Cream Cold Brew',
    subtitle: 'Creamy Brown Butter Cold Custom',
    description: 'Slow-steeped cold brew sweetened with vanilla syrup, topped with silky pistachio cream cold foam and salted brown-butter crumbs.',
    price: 5.95,
    calories: 250,
    bgGradient: 'from-emerald-500/15 to-teal-600/5',
    tagColor: 'bg-emerald-600 text-white',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'peppermint-mocha',
    name: 'Toasted Peppermint Mocha',
    subtitle: 'Holiday Classic Return',
    description: 'Espresso with sweet mocha sauce, toasted peppermint syrup, blended with velvety milk, whipped cream, and chocolate curls.',
    price: 6.15,
    calories: 440,
    bgGradient: 'from-red-500/10 to-rose-600/5',
    tagColor: 'bg-rose-600 text-white',
    image: 'https://images.unsplash.com/photo-1579888944880-dc97ec6df168?auto=format&fit=crop&q=80&w=600'
  }
];

export default function Hero({ onNavigate, onAddSeasonalToCart }: HeroProps) {
  const [activeSeasonalIdx, setActiveSeasonalIdx] = useState(0);

  const activeSeasonal = SEASONAL_DRINKS[activeSeasonalIdx];

  return (
    <section id="hero-section" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-sand dark:bg-[#1E3932] overflow-hidden transition-colors duration-305">
      {/* Decorative Background Elements */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-starbucks-green/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline and CTAs (lg:col-span-7) */}
          <div id="hero-text-block" className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-pine/50 border border-pine/10">
              <Sparkles className="w-3.5 h-3.5 text-starbucks-green dark:text-gold" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-pine dark:text-[#EDE6DB]">New Seasonal Favourites are here!</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-6xl text-pine dark:text-sand leading-tight tracking-tight">
              Crafted Coffee. <br />
              <span className="text-starbucks-green dark:text-gold block mt-1">Meaningful Connections.</span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-2xl text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
              Experience exceptional coffee, handcrafted espresso beverages of legendary quality, and warm welcoming moments worth sharing. Every morning coffee is brewed to perfection.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('menu')}
                className="px-8 py-3.5 bg-starbucks-green hover:bg-pine text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-none hover:scale-[1.01] transition-all flex items-center gap-2 cursor-pointer"
              >
                Order Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('menu')}
                className="px-8 py-3.5 bg-transparent border-2 border-pine text-pine dark:border-sand dark:text-sand hover:bg-pine/5 text-xs font-bold uppercase tracking-widest rounded-full transition-colors cursor-pointer"
              >
                Explore Menu
              </button>
            </div>

            {/* Micro Badges / Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-pine/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#006241]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-pine dark:text-gray-300">Ethical Sourcing</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-gold fill-gold" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-pine dark:text-gray-300">Earn 2★ Per Dollar</span>
              </div>
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-[#006241]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-pine dark:text-gray-300">Contactless Pickup</span>
              </div>
            </div>
          </div>

          {/* Seasonal Featured Drink Display (lg:col-span-5) */}
          <div id="hero-showcase-block" className="lg:col-span-5">
            <div className={`relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${activeSeasonal.bgGradient} border border-white/25 shadow-2xl transition-all duration-500`}>
              
              {/* Product Badge */}
              <span className={`absolute top-4 left-4 z-10 text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full ${activeSeasonal.tagColor}`}>
                Seasonal Favorite
              </span>

              {/* Slider Image with Framed border */}
              <div className="aspect-square relative w-full overflow-hidden rounded-2xl bg-gray-100 shadow-lg border-2 border-white dark:border-[#1E3932]">
                <img
                  src={activeSeasonal.image}
                  alt={activeSeasonal.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Drink text info */}
              <div className="mt-6 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif font-black text-xl text-[#1E3932] dark:text-[#F7F3E9]">{activeSeasonal.name}</h3>
                    <p className="text-xs text-[#006241] dark:text-[#CBA258] font-bold">{activeSeasonal.subtitle}</p>
                  </div>
                  <span className="font-serif font-black text-lg text-[#1E3932] dark:text-[#CBA258]">${activeSeasonal.price}</span>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-3">
                  {activeSeasonal.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-white/10 mt-4">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{activeSeasonal.calories} Calories</span>
                  <button
                    onClick={() => onAddSeasonalToCart(activeSeasonal.id)}
                    className="bg-[#006241] hover:bg-[#1E3932] text-white text-xs font-bold py-1.5 px-4 rounded-full shadow-md transition-colors cursor-pointer"
                  >
                    Quick Add to Order
                  </button>
                </div>
              </div>

              {/* Selector Tabs for Seasonal Drinks */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {SEASONAL_DRINKS.map((drink, idx) => (
                  <button
                    key={drink.id}
                    onClick={() => setActiveSeasonalIdx(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeSeasonalIdx === idx ? 'w-8 bg-[#006241] dark:bg-[#CBA258]' : 'w-2.5 bg-gray-300 dark:bg-gray-600'
                    }`}
                    title={drink.name}
                  ></button>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
