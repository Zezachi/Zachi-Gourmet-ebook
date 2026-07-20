import { motion } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, Heart } from "lucide-react";
import { IMAGES } from "../constants";

interface HeroProps {
  onOpenCheckout: () => void;
}

export default function Hero({ onOpenCheckout }: HeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center py-12 md:py-20 overflow-hidden bg-brand-dark">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/15 rounded-full border border-brand-orange/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">
                Zachi Gourmet • Volume 1
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="font-display font-black text-4xl sm:text-5xl xl:text-6xl text-white tracking-tight leading-none">
                Risotos: <span className="text-brand-orange block sm:inline">A maestria culinária</span> das texturas e sabores
              </h1>
              <p className="font-sans font-normal text-sm sm:text-base md:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Domine a arte do verdadeiro risoto. Aprenda técnicas profissionais para preparar pratos cremosos, equilibrados e dignos dos melhores restaurantes.
              </p>
            </motion.div>

            {/* Benefit Bullets */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span className="text-xs text-neutral-300 font-medium">Chega de risotos empapados ou sem sabor</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span className="text-xs text-neutral-300 font-medium">Aprenda o passo a passo definitivo do risoto perfeito</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span className="text-xs text-neutral-300 font-medium">Receitas testadas e fáceis de reproduzir</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span className="text-xs text-neutral-300 font-medium">Economize tempo e surpreenda com pratos memoráveis</span>
              </div>
            </motion.div>

            {/* CTA fold */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="hero-cta-main"
                onClick={onOpenCheckout}
                className="animate-pulse-subtle px-8 py-4 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-2xl font-display font-bold text-sm tracking-widest transition-all shadow-lg shadow-brand-orange/30 flex items-center justify-center gap-3 cursor-pointer"
              >
                QUERO APRENDER AGORA
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="flex flex-col justify-center px-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-white font-bold">
                  <span className="text-neutral-500 line-through">R$69,90</span>
                  <span className="text-brand-orange text-sm">R$24,90</span>
                </div>
                <span className="text-[10px] text-neutral-400 mt-0.5">Preço promocional de lançamento</span>
              </div>
            </motion.div>

            {/* Quick Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-neutral-400 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Garantia de 7 dias
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-emerald-500" />
                Acesso Vitalício
              </span>
            </motion.div>
          </div>

          {/* Hero Right Content - Stunning 3D Book Cover Rendering */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group">
              {/* Glow background */}
              <div className="absolute -inset-4 bg-brand-orange/20 rounded-[2.5rem] blur-2xl group-hover:bg-brand-orange/35 transition-all duration-700 pointer-events-none" />
              
              {/* Virtual Book Mockup container */}
              <div className="relative w-72 sm:w-80 md:w-96 aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl border border-neutral-800 bg-brand-card transition-all duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1">
                <img
                  src={IMAGES.cover}
                  alt="eBook Risotos Volume 1"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Book edge highlights */}
                <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 via-white/10 to-transparent" />
                <div className="absolute inset-y-0 left-3 w-[1px] bg-white/15" />
              </div>

              {/* Decorative Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-brand-card/95 backdrop-blur-md border border-neutral-800 rounded-2xl p-4 shadow-xl flex items-center gap-3.5 max-w-[210px] hidden sm:flex"
              >
                <div className="w-10 h-10 rounded-full bg-brand-orange/15 flex items-center justify-center text-brand-orange">
                  <Heart className="w-5 h-5 fill-brand-orange" />
                </div>
                <div>
                  <span className="block font-display font-black text-white text-xs">Aprenda a fazer</span>
                  <span className="block text-[10px] text-neutral-400">risotos cremosos irresistíveis</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex flex-col items-center justify-center mt-12 lg:mt-20">
          <motion.a
            href="#benefits"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="flex flex-col items-center gap-1.5 text-[10px] tracking-widest uppercase font-bold text-neutral-500 hover:text-brand-orange transition-colors"
          >
            Descubra Mais
            <span className="text-lg font-normal leading-none">↓</span>
          </motion.a>
        </div>

      </div>
    </section>
  );
}
