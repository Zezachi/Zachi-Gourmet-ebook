import { motion } from "motion/react";
import { ChefHat, Award, GraduationCap, Heart } from "lucide-react";

export default function AuthorSection() {
  return (
    <section id="author" className="py-20 md:py-28 bg-brand-dark relative overflow-hidden">
      
      {/* Background graphic elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-brand-card/30 border border-neutral-800/80 rounded-3xl p-8 md:p-12 space-y-8 md:space-y-10 backdrop-blur-sm relative"
        >
          {/* Radial glow subtle */}
          <div className="absolute -inset-px bg-gradient-to-b from-brand-orange/10 to-transparent rounded-3xl -z-10 opacity-50" />

          {/* Top Header info (Centered) */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/10 rounded-full border border-brand-orange/20 mx-auto">
              <ChefHat className="w-3.5 h-3.5 text-brand-orange" />
              <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Quem te guiará</span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
              Muito prazer, sou o Chef Zé Zachi
            </h2>
            
            <p className="font-sans text-neutral-400 text-sm sm:text-base leading-relaxed">
              Apaixonado por gastronomia, pesquisador das técnicas clássicas italianas e criador do projeto Zachi Gourmet.
            </p>
          </div>

          {/* Personal Statement Blockquote (Centered focus) */}
          <div className="max-w-2xl mx-auto">
            <blockquote className="border-l-4 border-brand-orange pl-6 py-2.5 italic text-neutral-200 text-sm sm:text-base leading-relaxed bg-neutral-900/50 rounded-r-xl">
              "A proposta deste ebook é compartilhar conhecimento de maneira simples, prática e acessível para que qualquer pessoa consiga preparar risotos inesquecíveis em sua própria casa, sem complicação ou necessidade de ingredientes absurdamente caros."
            </blockquote>
          </div>

          {/* Authority/Trust Bullets (3 Columns layout on desktop for perfect visual balance) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-neutral-800/60">
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-brand-orange shrink-0">
                <Award className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-xs">Técnica Tradicional</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Estudo aprofundado do terroir e tradições do Norte da Itália.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-brand-orange shrink-0">
                <GraduationCap className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-xs">Metodologia Exclusiva</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Didática visual passo a passo que elimina termos técnicos confusos.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-brand-orange shrink-0">
                <Heart className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-xs">Comunidade Ativa</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Criador do projeto Zachi Gourmet, conectando apaixonados por gastronomia.</p>
              </div>
            </div>
          </div>

          {/* Signature representation (Centered) */}
          <div className="pt-2 flex flex-col items-center justify-center border-t border-neutral-800/40">
            <span className="font-serif text-neutral-400 italic text-xl opacity-85 select-none font-light tracking-wide">
              Zé Zachi
            </span>
            <span className="text-[10px] text-neutral-500 uppercase font-mono tracking-wider mt-1">Fundador, Zachi Gourmet</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
