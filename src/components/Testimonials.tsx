import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../constants";
import { ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 md:py-28 bg-brand-dark relative overflow-hidden border-t border-b border-neutral-900/40">
      
      {/* Glow decorative element */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/10 rounded-full border border-brand-orange/20">
            <MessageSquare className="w-3.5 h-3.5 text-brand-orange" />
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Relatos Reais</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            O que dizem os leitores do livro
          </h2>
        </div>

        {/* Slider Card */}
        <div className="relative bg-brand-card border border-neutral-800 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden min-h-[280px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 flex-1"
            >
              {/* Stars rendering */}
              <div className="flex items-center gap-1">
                {[...Array(TESTIMONIALS[currentIndex].stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-orange fill-brand-orange" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-lg md:text-xl font-medium text-white italic leading-relaxed font-sans">
                "{TESTIMONIALS[currentIndex].text}"
              </p>

              {/* Reviewer Details */}
              <div className="pt-2">
                <span className="block font-display font-bold text-white text-sm sm:text-base">
                  {TESTIMONIALS[currentIndex].author}
                </span>
                <span className="block text-xs text-neutral-400 mt-0.5">
                  {TESTIMONIALS[currentIndex].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between border-t border-neutral-800/60 pt-6 mt-6">
            
            {/* Pagination Indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === index ? "bg-brand-orange w-6" : "bg-neutral-800 hover:bg-neutral-700"
                  }`}
                />
              ))}
            </div>

            {/* Slide Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-brand-orange/30 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-brand-orange/30 text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
