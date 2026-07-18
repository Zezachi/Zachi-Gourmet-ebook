import { motion } from "motion/react";
import { GALLERY } from "../constants";
import { Image as ImageIcon, Heart } from "lucide-react";

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-brand-dark/95 border-t border-neutral-900/40 relative">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/10 rounded-full border border-brand-orange/20">
            <ImageIcon className="w-3.5 h-3.5 text-brand-orange" />
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Alta Resolução</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Nossa Galeria Gourmet
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Inspire-se e veja os resultados visuais espetaculares que você alcançará seguindo nossas proporções.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {GALLERY.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-neutral-800 bg-brand-card aspect-square shadow-lg"
            >
              {/* Image with zoom effect */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Black overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 transition-opacity" />

              {/* Absolute elements */}
              <div className="absolute top-4 right-4 z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-dark/80 backdrop-blur-md text-brand-orange border border-neutral-800 px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>

              {/* Bottom text info */}
              <div className="absolute bottom-6 left-6 right-6 space-y-1 z-10">
                <div className="flex items-center gap-1.5 text-neutral-400">
                  <Heart className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Guia de Preparo Incluso</span>
                </div>
                <h3 className="font-display font-black text-white text-lg tracking-tight group-hover:text-brand-orange transition-colors">
                  {item.title}
                </h3>
                <p className="text-neutral-400 text-xs line-clamp-1">
                  Aprenda as dosagens exatas, ponto de cozimento dos grãos e técnicas de acabamento de chef.
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
