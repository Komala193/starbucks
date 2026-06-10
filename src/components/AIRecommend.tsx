import { useState, useEffect } from 'react';
import { Sparkles, Compass, Check, ArrowRight, Star, Heart, Flame, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, RecommendationResponse } from '../types';
import { PRODUCTS } from '../data/menu';

interface AIRecommendProps {
  onAddProductToCart: (product: Product) => void;
  onNotify: (message: string) => void;
}

const BARISTA_LOADER_STEPS = [
  'Measuring artisanal single-origin coffee grains...',
  'Extracting rich espresso shots at perfect pressure...',
  'Whipping delicate velvet vanilla sweet foams...',
  'Gently swirling caramel drizzles on the golden layer...'
];

export default function AIRecommend({ onAddProductToCart, onNotify }: AIRecommendProps) {
  // Option selectors
  const [selectedMood, setSelectedMood] = useState<string>('tired');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('sweet');
  const [selectedTemp, setSelectedTemp] = useState<'hot' | 'iced' | 'any'>('any');

  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  const [loaderTextIdx, setLoaderTextIdx] = useState(0);

  // Recommendations result
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [isApiKeyMissing, setIsApiKeyMissing] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoaderTextIdx((prev) => (prev + 1) % BARISTA_LOADER_STEPS.length);
      }, 1200);
    } else {
      setLoaderTextIdx(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleQueryAI = async () => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood: selectedMood,
          flavorProfile: selectedFlavor,
          temperaturePreference: selectedTemp
        })
      });
      const data = await response.json();
      setRecommendation(data);
      setIsApiKeyMissing(data.apiKeyMissing);

      onNotify('Barista AI: Formulated your custom coffee recipe successfully!');
    } catch (error) {
      console.error('Error fetching AI recommendations:', error);
      onNotify('System Alert: Network error. Reverting to artisanal mock presets.');
    } finally {
      setIsLoading(false);
    }
  };

  // Map matching menu IDs from recommendation back to real Product items
  const matchedProducts = PRODUCTS.filter((item) => {
    return recommendation?.matchingMenuIds?.includes(item.id);
  });

  return (
    <section id="ai-recommender" className="py-16 sm:py-24 bg-[#EDE6DB]/50 dark:bg-black/10 transition-colors duration-300 relative overflow-hidden mt-[1px]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-starbucks-green dark:text-gold bg-white dark:bg-black/35 px-3 py-1 rounded-full mb-3 border border-pine/10">
            <Compass className="w-3.5 h-3.5 text-starbucks-green" /> AI Barista Companion
          </div>
          <h2 className="font-serif italic font-normal text-3xl text-pine dark:text-sand">
            Personalized Product Recommendations
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto my-3"></div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Feeling tired, stressed, or inspired? Share your exact mood and taste craving, and let our Gemini AI Barista formulate a customized menu recommendation.
          </p>
        </div>

        {/* Master Options and Display Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Options Panel (md:col-span-5) */}
          <div className="md:col-span-5 bg-white dark:bg-pine border border-pine/10 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-none flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-serif italic font-normal text-lg text-pine dark:text-sand pb-2 border-b border-pine/5 dark:border-white/5">
                Customize Craving Criteria
              </h3>

              {/* Mood Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">How are you feeling?</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'tired', label: 'Tired 🥱' },
                    { id: 'stressed', label: 'Stressed 🤯' },
                    { id: 'inspired', label: 'Inspired 💡' },
                    { id: 'joyful', label: 'Joyful 😊' },
                  ].map((moodItem) => (
                    <button
                      key={moodItem.id}
                      onClick={() => setSelectedMood(moodItem.id)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedMood === moodItem.id
                          ? 'bg-starbucks-green text-white border-transparent'
                          : 'bg-sand/60 dark:bg-black/10 text-pine dark:text-sand border-transparent hover:bg-sand'
                      }`}
                    >
                      {moodItem.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor Selector */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">What flavor do you crave?</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'sweet', label: 'Sweet & Indulgent' },
                    { id: 'balanced', label: 'Mild & Balanced' },
                    { id: 'rich', label: 'Rich & Bold' },
                    { id: 'tropical', label: 'Zesty & Tropical' },
                  ].map((flv) => (
                    <button
                      key={flv.id}
                      onClick={() => setSelectedFlavor(flv.id)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all border ${
                        selectedFlavor === flv.id
                          ? 'bg-starbucks-green text-white border-transparent'
                          : 'bg-sand/60 dark:bg-black/10 text-pine dark:text-sand border-transparent hover:bg-sand'
                      }`}
                    >
                      {flv.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Temp Selector */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Cup Temperature</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'any', label: 'Any' },
                    { id: 'hot', label: 'Warm Hot' },
                    { id: 'iced', label: 'Cold Iced' },
                  ].map((t_item) => (
                    <button
                      key={t_item.id}
                      onClick={() => setSelectedTemp(t_item.id as any)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedTemp === t_item.id
                          ? 'bg-starbucks-green text-white border-transparent'
                          : 'bg-sand/60 dark:bg-black/10 text-pine dark:text-sand border-transparent hover:bg-sand'
                      }`}
                    >
                      {t_item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Launch Query button */}
            <div className="pt-4 mt-4 border-t border-pine/5 dark:border-white/5">
              <button
                onClick={handleQueryAI}
                disabled={isLoading}
                className="w-full bg-starbucks-green hover:bg-pine text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-gold fill-gold" />}
                {isLoading ? 'Brewing custom recipe...' : 'Generate AI Drink'}
              </button>
            </div>
          </div>

          {/* Results Display Panel (md:col-span-7) */}
          <div className="md:col-span-7 flex flex-col justify-center">
            
            {/* Loading placeholder */}
            {isLoading && (
              <div className="bg-white dark:bg-[#1E3932] rounded-3xl p-8 border border-gray-150 dark:border-white/5 shadow-xl h-full flex flex-col justify-center items-center text-center space-y-4">
                {/* Visual loading icon */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-[#006241]/20 dark:border-amber-400/20 border-t-emerald-600 dark:border-t-amber-400 animate-spin"></div>
                  <Sparkles className="w-6 h-6 text-[#006241] dark:text-amber-400 animate-ping" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-black text-gray-700 dark:text-white">Crafting Your Tailored Brew</h4>
                  <p className="text-xs text-[#006241] dark:text-amber-400 font-bold max-w-xs animate-pulse">
                    "{BARISTA_LOADER_STEPS[loaderTextIdx]}"
                  </p>
                </div>
              </div>
            )}

            {/* Initial Blank state */}
            {!isLoading && !recommendation && (
              <div className="bg-white/80 dark:bg-[#1E3932]/75 rounded-3xl p-8 border border-dashed border-[#006241]/20 dark:border-white/10 shadow-lg h-full flex flex-col justify-center items-center text-center space-y-4 py-16">
                <span className="text-5xl">🔮</span>
                <div className="space-y-1 max-w-sm">
                  <h4 className="font-serif font-black text-[#1E3932] dark:text-[#EDE6DB]">Artisanal Recommendations Engine</h4>
                  <p className="text-xs text-gray-400">Choose your current emotional mood & flavor preference on the left and click "Generate AI Drink" to see recommendation outcomes.</p>
                </div>
              </div>
            )}

            {/* Structured Recommendation Result Card */}
            {!isLoading && recommendation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-[#1E3932] border border-gray-150 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl text-left space-y-6 relative overflow-hidden"
              >
                {/* Missing Key Warning flag */}
                {isApiKeyMissing && (
                  <div className="bg-amber-100/80 border border-amber-300 p-2.5 rounded-xl text-[10px] text-amber-800 font-bold mb-2 flex items-center gap-1.5 shadow-sm">
                    ⚠️ API Key is missing in workspace secrets. Displaying gourmet local recommendation.
                  </div>
                )}

                {/* Beverage header */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#006241] dark:text-amber-400">Recommended Recipe</span>
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="font-serif font-black text-xl sm:text-2xl text-[#1E3932] dark:text-white">
                      {recommendation.recommendedBeverage.name}
                    </h4>
                    <span className="text-xs bg-emerald-600 text-white font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 shrink-0 shadow-xs">
                      <Flame className="w-3.5 h-3.5 fill-white" />
                      {recommendation.recommendedBeverage.estimatedCalories} Cal
                    </span>
                  </div>
                </div>

                {/* Description and Visual tone */}
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                    {recommendation.recommendedBeverage.description}
                  </p>
                  <p className="text-xs font-bold text-gray-500 dark:text-gray-400 bg-[#F7F3E9] dark:bg-black/15 p-2 rounded-lg border dark:border-white/5">
                    🎨 <span className="opacity-75">Visual Presentation:</span> "{recommendation.recommendedBeverage.visualTone}"
                  </p>
                </div>

                {/* Custom Secret and Food Match */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t dark:border-white/5">
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-[#006241] dark:text-amber-400">Barista Customization Tip</p>
                    <p className="text-[11px] text-gray-600 dark:text-emerald-400 leading-normal italic font-medium">
                      "{recommendation.recommendedBeverage.customizationSecret}"
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-gray-450">Perfect Food Pairing</p>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-normal font-sans">
                      {recommendation.recommendedBeverage.pairingDescription}
                    </p>
                  </div>
                </div>

                {/* Matching Menu products links */}
                {matchedProducts.length > 0 && (
                  <div className="pt-4 border-t dark:border-white/5 space-y-3">
                    <p className="text-[10px] font-black uppercase text-gray-405 tracking-wider">Matching standard menu candidates:</p>
                    <div className="space-y-2.5">
                      {matchedProducts.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between p-2 rounded-xl bg-[#F7F3E9]/50 dark:bg-black/15 border dark:border-white/5 text-xs text-left"
                        >
                          <div className="flex items-center gap-2">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <p className="font-serif font-black">{p.name}</p>
                              <p className="text-[10px] text-gray-400">${p.price.toFixed(2)}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => { onAddProductToCart(p); onNotify(`Success: Added "${p.name}" option to cart!`); }}
                            className="bg-[#006241] hover:bg-[#1E3932] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-[10px] font-bold py-1.5 px-4 rounded-full shadow-xs cursor-pointer flex items-center gap-1 shrink-0"
                          >
                            Add to Order <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
