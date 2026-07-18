import { motion } from "motion/react";
import { BENEFITS } from "../constants";
import { Sparkles } from "lucide-react";

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-brand-dark relative overflow-hidden border-t border-neutral-900/40">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/10 rounded-full border border-brand-orange/20">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Mais que um Livro</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Muito mais do que um simples livro de receitas
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Uma verdadeira mentoria gastronômica em formato digital. Aprenda a ciência por trás de cada processo químico e físico para obter resultados profissionais consistentes.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-6 bg-brand-card hover:bg-neutral-900/60 border border-neutral-800/80 hover:border-brand-orange/30 rounded-2xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center text-2xl shadow-inner group-hover:bg-brand-orange/10 transition-colors">
                  {benefit.emoji}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-base text-white group-hover:text-brand-orange transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
