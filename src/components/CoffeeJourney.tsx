import { useState } from 'react';
import { Compass, Flame, ShieldCheck, Heart, Coffee, Globe, TreePine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const JOURNEY_STEPS = [
  {
    id: 'step-1',
    title: '1. Ethical Sourcing',
    icon: Globe,
    headline: 'Supporting Farmers & Wild Eco-Life',
    text: 'We pay fair, premium prices directly to coffee farmers that implement environmental agricultural methods. Our agronomists test soil, donate resilient seedlings, and support local communities in nine origin-based farmer support support centers worldwide.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'step-2',
    title: '2. Coffee Farming',
    icon: TreePine,
    headline: 'Grown with Uncompromising Care',
    text: 'The best coffee comes from high altitude hillsides. Our arabica cherries grow shaded under foliage canopy, ripening slowly to develop complex, deep sugar profiles before handpicking at peak maturity.',
    image: 'https://images.unsplash.com/photo-1510707577719-0d158359986b?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'step-3',
    title: '3. Roasting Process',
    icon: Flame,
    headline: 'Unlocking Infinite Flavors',
    text: 'Each coffee bean demands a customized roast curve of temperature and time. Our master roasters coax out unique sweet profiles, locking in caramelized sugars for Blonde, Medium, and dark signature roasts.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'step-4',
    title: '4. Quality Testing',
    icon: ShieldCheck,
    headline: 'Three Standard Cups of Perfection',
    text: 'Our sensory experts taste-test each shipment lot three separate times before it departs sourcing docks and roasting facilities: first as raw green coffee, second as roasted samples, and a third pre-brew test.',
    image: 'https://images.unsplash.com/photo-1551046713-b45fdb3799d5?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'step-5',
    title: '5. Brewing Excellence',
    icon: Coffee,
    headline: 'Handcrafted by Passionate Baristas',
    text: 'This is where coffee passion completes its story. Our baristas grind beans per order, calibrating express shots, steaming silky microfoam, and pouring custom orders with care and premium customer loyalty.',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=500'
  }
];

export default function CoffeeJourney() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeStep = JOURNEY_STEPS[activeStepIdx];
  const StepIcon = activeStep.icon;

  return (
    <section id="journey" className="py-16 sm:py-24 bg-white dark:bg-[#1E3932]/35 text-[#1E3932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div id="journey-intro" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-starbucks-green dark:text-gold bg-sand dark:bg-[#1E3932]/70 px-3.5 py-1.5 rounded-full mb-3 border border-pine/10">
            <Compass className="w-3.5 h-3.5 text-starbucks-green" /> From Farm to Cup
          </div>
          <h2 className="font-serif italic font-normal text-3xl sm:text-4xl text-pine dark:text-sand">
            The Coffee Journey Story
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto my-4"></div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Our commitment to quality begins with relationships at global farms and finishes with handcrafted coffee comforts in your morning cup. Take the journey step-by-step.
          </p>
        </div>

        {/* Step Navigation Pipeline */}
        <div id="journey-navigation-rail" className="flex justify-between items-center bg-sand dark:bg-black/15 p-2 rounded-2xl max-w-4xl mx-auto mb-12 flex-wrap gap-2 md:flex-nowrap border border-pine/5">
          {JOURNEY_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStepIdx === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStepIdx(idx)}
                className={`flex-1 py-3 px-1 md:px-4 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 min-w-[120px] ${
                  isActive
                    ? 'bg-starbucks-green text-white shadow-none'
                    : 'text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="truncate">{step.title.split('. ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Presentation card */}
        <div className="max-w-4xl mx-auto bg-sand/15 dark:bg-black/10 rounded-3xl overflow-hidden border border-pine/10 dark:border-white/5 shadow-none">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Visual Part */}
            <div className="aspect-square relative overflow-hidden bg-gray-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep.id}
                  src={activeStep.image}
                  alt={activeStep.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute top-4 left-4 bg-[#1E3932] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-none flex items-center gap-1.5 border border-white/10">
                <StepIcon className="w-3.5 h-3.5 text-gold" /> {activeStep.title}
              </div>
            </div>

            {/* Description Text Part */}
            <div className="p-8 sm:p-10 flex flex-col justify-between dark:text-[#EDE6DB]">
              <div className="space-y-4">
                <h3 className="font-serif italic font-normal text-2xl text-pine dark:text-gold">
                  {activeStep.headline}
                </h3>
                <p className="text-xs sm:text-sm text-gray-650 dark:text-gray-300 leading-relaxed font-sans mt-2">
                  {activeStep.text}
                </p>
              </div>

              {/* Step counter dots */}
              <div className="flex items-center gap-3 pt-6 border-t border-gray-200/50 mt-6 justify-between">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Interactive Experience</p>
                <div className="flex items-center gap-1.5">
                  {JOURNEY_STEPS.map((_, i_idx) => (
                    <button
                      key={i_idx}
                      onClick={() => setActiveStepIdx(i_idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        activeStepIdx === i_idx
                          ? 'bg-[#006241] w-6 dark:bg-amber-400'
                          : 'bg-gray-300 dark:bg-gray-700'
                      }`}
                      title={`Go to step ${i_idx + 1}`}
                    ></button>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
