import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/menu';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[activeIdx];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-sand dark:bg-[#1E3932]/25 transition-colors overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-starbucks-green dark:text-gold bg-white dark:bg-black/20 p-2 rounded-xl border border-pine/10 mb-2.5">
            <MessageSquare className="w-3.5 h-3.5 text-starbucks-green" /> Guest Feedback
          </div>
          <h2 className="font-serif italic font-normal text-3xl text-pine dark:text-sand">What Customers Love</h2>
          <div className="w-12 h-0.5 bg-gold mx-auto my-3"></div>
        </div>

        {/* Carousel frame */}
        <div className="relative bg-white dark:bg-pine border border-pine/10 dark:border-white/5 rounded-3xl p-6 sm:p-12 shadow-none">
          {/* Quote vector icon */}
          <span className="absolute top-6 right-8 text-emerald-100/30 dark:text-emerald-950/10 scale-150 rotate-180 transform select-none">
            <Quote className="w-16 h-16" />
          </span>

          <div className="min-h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Stars ratings */}
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: activeTestimonial.rating }).map((_, i_idx) => (
                    <Star key={i_idx} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-serif italic text-pine dark:text-gray-100 text-base sm:text-lg leading-relaxed">
                  "{activeTestimonial.comment}"
                </p>

                {/* Profile card metadata details */}
                <div className="flex items-center gap-4 mt-4">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-pine/10"
                  />
                  <div className="text-left">
                    <h5 className="font-serif italic font-normal text-sm text-pine dark:text-white leading-tight">
                      {activeTestimonial.name}
                    </h5>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{activeTestimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Steppers controls arrows */}
            <div className="flex items-center justify-between border-t border-pine/10 dark:border-white/5 pt-6 mt-8">
              {/* index indicators dots */}
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((_, i_idx) => (
                  <button
                    key={i_idx}
                    onClick={() => setActiveIdx(i_idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      activeIdx === i_idx
                        ? 'bg-starbucks-green w-4 dark:bg-gold'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                    title={`Slide ${i_idx + 1}`}
                  ></button>
                ))}
              </div>

              {/* Arrow controls */}
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="p-1.5 border border-pine/10 rounded-full hover:bg-sand dark:hover:bg-white/5 text-gray-500 dark:text-white transition-colors cursor-pointer"
                  title="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1.5 border border-pine/10 rounded-full hover:bg-sand dark:hover:bg-white/5 text-gray-500 dark:text-white transition-colors cursor-pointer"
                  title="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
