import { motion } from "motion/react";
import { IMAGES } from "../constants";
import { Check, X, ShieldAlert, BadgeCheck } from "lucide-react";

export default function Transformation() {
  const antesItems = [
    "Risotos empapados e sem estrutura",
    "Sem a cremosidade característica",
    "Arroz passado ou cozido de forma desigual",
    "Pouco sabor e caldos artificiais industriais"
  ];

  const depoisItems = [
    "Cremosidade perfeita 'all'onda'",
    "Técnica profissional de tostagem e emulsão",
    "Grãos cozidos rigorosamente al dente",
    "Sabor intenso e caldos caseiros aromáticos"
  ];

  return (
    <section id="transformation" className="py-20 md:py-28 bg-brand-dark border-t border-b border-neutral-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Gorgeous Risotto Photo */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-brand-orange/10 rounded-[2.5rem] blur-xl pointer-events-none" />
            
            <div className="relative rounded-[2rem] overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
              <img
                src={IMAGES.bacon}
                alt="Perfect Bacon Risotto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-orange block">Apresentação Exclusiva</span>
                  <h3 className="font-display font-bold text-white text-base">Risoto Carbonara</h3>
                </div>
                <span className="text-xs bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-white font-medium border border-white/10">
                  Pág. 42
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Before and After Comparison */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">Evolução Gastronômica</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
                Transforme sua cozinha para sempre
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Descubra por que o risoto não é apenas 'arroz cozido com complementos', mas sim uma reação física precisa de amidos, gorduras e temperaturas. 
              </p>
            </div>

            {/* Comparison Widget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              {/* Antes (Failure path) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-5 bg-neutral-900/40 rounded-2xl border border-red-950/20 space-y-4"
              >
                <div className="flex items-center gap-2 text-red-400">
                  <ShieldAlert className="w-5 h-5" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider">Como Amador (Antes)</span>
                </div>
                <ul className="space-y-3">
                  {antesItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Depois (Success path) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-5 bg-brand-orange/5 rounded-2xl border border-brand-orange/20 space-y-4"
              >
                <div className="flex items-center gap-2 text-brand-orange">
                  <BadgeCheck className="w-5 h-5 text-brand-orange" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider">Como Chef (Depois)</span>
                </div>
                <ul className="space-y-3">
                  {depoisItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-200">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
