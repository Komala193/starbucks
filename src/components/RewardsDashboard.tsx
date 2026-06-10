import { useState } from 'react';
import { Star, ChevronRight, Gift, Trophy, Smartphone, Sparkles, Plus, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REWARD_TIERS } from '../data/menu';

interface RewardsDashboardProps {
  stars: number;
  onUpdateStars: (newStarsValue: number) => void;
  onNotify: (message: string) => void;
}

export default function RewardsDashboard({ stars, onUpdateStars, onNotify }: RewardsDashboardProps) {
  const [selectedTierIdx, setSelectedTierIdx] = useState(2); // 150 stars as default selection

  const activeTier = REWARD_TIERS[selectedTierIdx];

  const handleEarnStarsSim = () => {
    onUpdateStars(stars + 15);
    onNotify('Loyalty Tracker: Earned 15 Gold Stars! Keep brewing.');
  };

  const handleRedeemStarsSim = () => {
    if (stars >= activeTier.stars) {
      onUpdateStars(stars - activeTier.stars);
      onNotify(`Success: Redeemed ${activeTier.stars} stars for "${activeTier.title}"! Enjoy.`);
    } else {
      onNotify(`Insufficient Stars: You need ${activeTier.stars - stars} more stars to redeem this reward.`);
    }
  };

  // Helper calculation for progress percentages
  const maxStarsLine = 400;
  const currentPercentage = Math.min(100, (stars / maxStarsLine) * 100);

  return (
    <section id="rewards" className="py-16 sm:py-24 bg-white dark:bg-[#1E3932]/35 transition-colors duration-300Scroll mt-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div id="rewards-intro" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#006241] dark:text-amber-400 bg-emerald-50 dark:bg-black/20 px-3 py-1.5 rounded-full mb-3">
            <Trophy className="w-4 h-4" /> Starbucks® Rewards Program
          </div>
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-[#1E3932] dark:text-[#EDE6DB]">
            Earn Stars, Enjoy Rewards
          </h2>
          <div className="w-16 h-1 bg-[#006241] mx-auto my-4 rounded-full"></div>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Join today to collect stars on every ordering. Turn stars into free customize modifiers, warm bakery goods, handcrafted expressos, and exclusive merchandise.
          </p>
        </div>

        {/* Dashboard Grid split into Tracker & Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Live Interactive Stars Tracker (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-[#F7F3E9] dark:bg-black/20 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-white/5 shadow-xl flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-white dark:bg-[#1E3932] p-4 rounded-2xl shadow-xs">
                <div>
                  <h4 className="text-xs uppercase font-black text-gray-400">Your Current Balance</h4>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-4xl font-serif font-black text-[#006241] dark:text-amber-400">{stars}</span>
                    <span className="text-sm font-black text-[#1E3932] dark:text-[#EDE6DB]">Stars Available</span>
                  </div>
                </div>
                {/* Simulator controls */}
                <button
                  onClick={handleEarnStarsSim}
                  className="bg-[#006241] hover:bg-[#1C3A27] text-white text-xs font-bold py-2.5 px-4 rounded-full shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Buy coffee (+15★)
                </button>
              </div>

              {/* Progress Bar with Tier Indicators */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between text-xs font-black text-gray-500 dark:text-gray-400 px-1">
                  <span>0★</span>
                  <span>400★</span>
                </div>
                
                {/* Horizontal Progress bar */}
                <div className="relative h-4 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#006241] to-amber-400 transition-all duration-700"
                    style={{ width: `${currentPercentage}%` }}
                  ></div>
                </div>

                {/* Progress Indicators / click triggers */}
                <div className="grid grid-cols-5 gap-1.5 pt-2 text-center">
                  {REWARD_TIERS.map((tier, idx) => (
                    <button
                      key={tier.stars}
                      onClick={() => setSelectedTierIdx(idx)}
                      className={`p-2 rounded-xl border transition-all ${
                        selectedTierIdx === idx
                          ? 'bg-white dark:bg-[#1E3932] text-[#006241] border-[#006241]/20 shadow-md font-black'
                          : 'bg-transparent text-gray-600 dark:text-[#EDE6DB] border-transparent hover:bg-gray-200/50'
                      }`}
                    >
                      <span className="block font-serif text-[12px] sm:text-sm">{tier.stars}★</span>
                      <span className="text-[8px] font-black uppercase text-gray-400 leading-none">Select</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Display Chosen Tier Description */}
              <div className="bg-white dark:bg-[#1E3932]/50 rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-white/5 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-[#006241] dark:text-amber-400">
                  <Award className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <h5 className="font-serif font-black text-base">{activeTier.title}</h5>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  {activeTier.description}
                </p>

                {/* Action to simulate trade in */}
                <div className="pt-3 flex items-center justify-between border-t border-gray-200/50 mt-4">
                  <span className="text-xs text-[#1E3932] dark:text-[#EDE6DB] font-extrabold pb-0">
                    Cost to redeem: {activeTier.stars} Stars
                  </span>
                  <button
                    onClick={handleRedeemStarsSim}
                    className="bg-amber-400 hover:bg-amber-500 text-[#1E3932] text-xs font-black py-2 px-5 rounded-full shadow-md transition-colors cursor-pointer"
                  >
                    Redeem Reward
                  </button>
                </div>
              </div>

            </div>

            {/* Note info */}
            <p className="text-[10px] text-gray-400 text-center mt-6">
              *Membership terms apply. Stars expire 6 months after the calendar month in which they were earned.
            </p>
          </div>

          {/* Column 2: Program Core Benefits Lists (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Benefit Item 1: Free Drinks */}
            <div className="bg-white dark:bg-[#1E3932] p-5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-black text-base text-[#1E3932] dark:text-[#EDE6DB]">Free Birthday Treats</h4>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  Earn a complimentary handcrafted beverage or delicious bakery sweet item on your birthday to start the day with celebration.
                </p>
              </div>
            </div>

            {/* Benefit Item 2: Custom Modifiers */}
            <div className="bg-white dark:bg-[#1E3932] p-5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-black text-base text-[#1E3932] dark:text-[#EDE6DB]">Personalized Deals</h4>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  Enjoy custom promotions tailored right to your taste buds. Unlock extra bonus point missions via email or our app weekly.
                </p>
              </div>
            </div>

            {/* Benefit Item 3: Order Ahead */}
            <div className="bg-white dark:bg-[#1E3932] p-5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-black text-base text-[#1E3932] dark:text-[#EDE6DB]">Mobile Ordering & Pay</h4>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  Order on the fly, customize to perfection, and tap securely to pay digital. Perfect contactless store pickups in seconds.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
