import { Smartphone, Apple, Play, Sparkles, Star, Zap, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

export default function MobileApp() {
  return (
    <section id="app-section" className="py-16 sm:py-24 bg-white dark:bg-[#1E3932]/35 text-[#1E3932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Descriptive benefits points (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#006241] dark:text-amber-400 bg-emerald-50 dark:bg-black/20 p-2 rounded-xl">
              <Smartphone className="w-4 h-4 text-[#006241] dark:text-[#CBA258]" /> Starbucks App
            </div>

            <h2 className="font-serif font-black text-3xl sm:text-4xl text-[#1E3932] dark:text-[#EDE6DB] leading-tight">
              Order Ahead with Ease & <br />
              <span className="text-[#006241] dark:text-[#CBA258]">Track Stars on the Fly</span>
            </h2>

            <div className="w-16 h-1 bg-[#006241] rounded-full"></div>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
              Tap into daily comforts with the Starbucks® app. Customize your cups, order securely from your couch, track your loyalty rewards stars on a gorgeous widget, and unlock double points during promotional weeks.
            </p>

            {/* List of features */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#006241]/10 text-[#006241] dark:bg-black/25 dark:text-amber-400 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-sm text-[#1E3932] dark:text-[#EDE6DB]">Skip the Wait entirely</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Order ahead dynamically, head directly to the pickup counter, and secure your prepared drink.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#006241]/10 text-[#006241] dark:bg-black/25 dark:text-amber-400 mt-0.5">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-black text-sm text-[#1E3932] dark:text-[#EDE6DB]">Digital Starbucks Cards Wallet</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Load digital balances instantly, swipe to pay safely at POS registers, and double your earning rate.</p>
                </div>
              </div>
            </div>

            {/* Store Download Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#download"
                onClick={(e) => { e.preventDefault(); alert('Apple App Store download initiated for user demo experience!'); }}
                className="bg-black text-white hover:bg-gray-900 border border-transparent flex items-center gap-3 py-2.5 px-6 rounded-xl shadow-lg transition-transform hover:scale-102"
              >
                <Apple className="w-6 h-6" />
                <div className="text-left leading-none">
                  <span className="text-[9px] text-gray-400 block uppercase">Download on the</span>
                  <span className="font-black text-xs sm:text-sm">App Store</span>
                </div>
              </a>

              <a
                href="#download"
                onClick={(e) => { e.preventDefault(); alert('Google Play Store download initiated for user demo experience!'); }}
                className="bg-black text-white hover:bg-gray-900 border border-transparent flex items-center gap-3 py-2.5 px-6 rounded-xl shadow-lg transition-transform hover:scale-102"
              >
                <Play className="w-6 h-6 fill-white text-black" />
                <div className="text-left leading-none">
                  <span className="text-[9px] text-gray-400 block uppercase">Get it on</span>
                  <span className="font-black text-xs sm:text-sm">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Elegant Phone mock interactive CSS diagram (lg:col-span-6) */}
          <div className="lg:col-span-6 flex justify-center">
            
            <div className="relative border-8 border-gray-900 dark:border-gray-800 bg-gray-900 w-64 h-[510px] rounded-[36px] shadow-2xl overflow-hidden">
              {/* Phone ear bar speaker & notch */}
              <div className="absolute top-0 inset-x-0 h-5 bg-gray-900 flex justify-center items-center z-20">
                <div className="w-20 h-3.5 bg-black rounded-b-xl"></div>
              </div>

              {/* Real App Screen Representation */}
              <div className="absolute inset-0 bg-[#EDE6DB] dark:bg-[#1E3932] flex flex-col justify-between pt-6 text-[#1E3932] dark:text-white p-4">
                
                {/* Simulated Header block */}
                <div className="flex items-center justify-between border-b border-gray-300/30 pb-2">
                  <span className="font-serif font-black text-xs select-none">Starbucks App</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    <span className="text-[8px] font-black uppercase text-emerald-600">Sync Live</span>
                  </div>
                </div>

                {/* Stars gauge display */}
                <div className="bg-white dark:bg-black/25 rounded-2xl p-3 border border-transparent dark:border-white/5 space-y-2 mt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] uppercase text-gray-400 font-bold">Good morning!</p>
                      <h4 className="text-xs font-serif font-black text-[#1E3932] dark:text-[#EDE6DB]">Member Account</h4>
                    </div>
                    <span className="text-xs font-black text-[#006241] dark:text-amber-400">150★</span>
                  </div>
                  {/* Progress bar miniature */}
                  <div className="h-1.5 bg-gray-250 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400" style={{ width: '38%' }}></div>
                  </div>
                  <p className="text-[7px] text-gray-400 text-center uppercase font-bold">You are 50 stars away from free latte</p>
                </div>

                {/* Popular Recipies lists */}
                <div className="flex-1 overflow-hidden pointer-events-none mt-3">
                  <h5 className="text-[8px] font-black uppercase text-gray-400 mb-2">Featured Recommendations</h5>
                  <div className="space-y-2">
                    
                    {/* Item 1 */}
                    <div className="bg-white/90 dark:bg-black/10 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-xs">☕</div>
                        <div>
                          <p className="text-[9px] font-black leading-tight">Vanilla Cold Brew</p>
                          <p className="text-[7px] text-gray-400 leading-none">110 Calories</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-black text-[#006241] dark:text-amber-400">$4.95</span>
                    </div>

                    {/* Item 2 */}
                    <div className="bg-white/90 dark:bg-black/10 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-orange-150 flex items-center justify-center text-xs">🥐</div>
                        <div>
                          <p className="text-[9px] font-black leading-tight">Butter Croissant</p>
                          <p className="text-[7px] text-gray-400 leading-none">260 Calories</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-black text-[#006241] dark:text-amber-400">$3.45</span>
                    </div>

                  </div>
                </div>

                {/* Navigation and cart buttons on the bottom of screen */}
                <div className="bg-white dark:bg-[#162A25] p-2 mt-2 rounded-xl flex items-center justify-between border border-transparent dark:border-white/5">
                  <div className="text-left font-serif">
                    <p className="text-[7px] text-gray-400 font-bold uppercase leading-none">Digital Card balance</p>
                    <p className="font-extrabold text-[12px] text-emerald-600">$18.50</p>
                  </div>
                  <button className="bg-[#006241] hover:bg-[#1E3932] text-white text-[9px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1">
                    <ShoppingCart className="w-3 h-3" /> Mobile Pay
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
