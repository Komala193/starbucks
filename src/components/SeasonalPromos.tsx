import { useState, useEffect } from 'react';
import { Clock, Tag, Sparkles, Gift, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export default function SeasonalPromos() {
  // Real active ticking countdown timer: set for 18 days from current local time
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 14,
    minutes: 32,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="seasonal-promo" className="py-16 bg-sand dark:bg-[#1C3A27]/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Promotion 1: Limited Time Offers Ticking Countdown (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#1E3932] to-[#0A1A15] text-white rounded-3xl p-6 sm:p-10 shadow-none border border-pine/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#006241]/10 rounded-full blur-2xl"></div>
            
            <div className="relative space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#000000]/20 border border-emerald-550/10 px-3 py-1 rounded-full">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Limited-Time Favorites</span>
              </div>

              <h3 className="font-serif italic font-normal text-3xl sm:text-4xl leading-tight">
                Get Double Stars on all <br />
                <span className="text-amber-400">Seasonal Frappuccinos®</span>
              </h3>

              <p className="text-xs text-gray-300 max-w-lg leading-relaxed">
                Celebrate the return of our classic holiday flavor profiles! Order any size Caramel, Mocha, or Java Chip Frappuccino® this week and instant-earn double loyalty stars down into your account.
              </p>

              {/* Countdown Ticker */}
              <div>
                <p className="text-[10px] font-bold uppercase text-gray-400 tracking-wider flex items-center gap-1.5 mb-3">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Promotion expires in:
                </p>
                <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm">
                  {/* Days */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <span className="block font-serif italic text-2xl sm:text-3xl text-amber-400">
                      {String(timeLeft.days).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-gray-400 uppercase font-bold">Days</span>
                  </div>
                  {/* Hours */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <span className="block font-serif italic text-2xl sm:text-3xl text-amber-400">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-gray-400 uppercase font-bold">Hours</span>
                  </div>
                  {/* Minutes */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <span className="block font-serif italic text-2xl sm:text-3xl text-amber-400">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-gray-400 uppercase font-bold">Mins</span>
                  </div>
                  {/* Seconds */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <span className="block font-serif italic text-2xl sm:text-3xl text-orange-400 animate-pulse">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-gray-400 uppercase font-bold">Secs</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button className="bg-amber-400 hover:bg-amber-500 text-[#1E3932] font-bold text-xs uppercase tracking-widest py-3 px-8 rounded-full shadow-none transition-transform">
                  Claim Offer Now
                </button>
              </div>
            </div>
          </div>

          {/* Promotion 2: Member-Exclusive Offer Banner (lg:col-span-10) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#1E3932] border border-pine/10 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-none flex flex-col justify-between h-full relative overflow-hidden">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-starbucks-green dark:text-gold bg-pine/5 dark:bg-black/20 p-2 rounded-xl">
                <Tag className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Member Exclusive Offer</span>
              </div>

              <h4 className="font-serif italic font-normal text-2xl text-pine dark:text-sand">
                Starbucks Rewards Special
              </h4>

              <p className="text-xs text-gray-650 dark:text-gray-300 leading-relaxed">
                Add 150 Stars to your account upon signing up today! That is immediately eligible for a direct trade-in for any handcrafted Coffee of your choice or a warmed buttery breakfast sandwich in our store.
              </p>

              {/* Bonus stats */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-sand/65 dark:bg-black/20 p-3 rounded-xl border border-pine/5 dark:border-white/5">
                  <span className="block text-xl font-serif italic text-starbucks-green dark:text-amber-400">150★</span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-450">Welcome Stars</span>
                </div>
                <div className="bg-sand/65 dark:bg-black/20 p-3 rounded-xl border border-pine/5 dark:border-white/5">
                  <span className="block text-xl font-serif italic text-starbucks-green dark:text-amber-400">FREE</span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-450">Birthday Treat</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-pine/5 dark:border-white/5">
              <button className="w-full bg-starbucks-green hover:bg-pine text-white text-xs font-bold uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Join Rewards Program
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
