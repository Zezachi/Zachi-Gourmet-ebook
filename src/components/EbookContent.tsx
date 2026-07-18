import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CHAPTERS, IMAGES } from "../constants";
import { 
  BookOpen, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  X, 
  CornerDownRight, 
  UtensilsCrossed 
} from "lucide-react";

export default function EbookContent() {
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(null);

  const selectedChapter = CHAPTERS.find((c) => c.id === selectedChapterId);

  // Map chapter index or id to a specific generated image for high visual fidelity
  const getChapterImage = (id: number) => {
    switch (id) {
      case 1:
        return IMAGES.cover;
      case 2:
        return IMAGES.cover;
      case 3:
        return IMAGES.riceTypes;
      case 4:
        return IMAGES.lemon;
      case 5:
        return IMAGES.cover;
      case 6:
        return IMAGES.funghi;
      case 7:
        return IMAGES.bacon;
      case 8:
        return IMAGES.cover;
      default:
        return IMAGES.cover;
    }
  };

  // Detailed mockup text for "página interna" of each chapter to amaze the buyer
  const getChapterMockupContent = (id: number) => {
    switch (id) {
      case 1:
        return {
          title: "A Ciência por Trás da Cremosidade",
          subtitle: "Temperatura, movimentos e o tempo preciso de cozimento.",
          text: "A cremosidade perfeita do risoto não vem de creme de leite ou aditivos, mas sim do movimento circular constante que estimula os grãos de arroz a liberarem o amido (amilose) de forma gradual na panela. Controlar o fogo e saber o momento exato de adicionar o caldo são as bases de uma técnica excelente. Cada mexida conta!",
          tip: "Dica do Chef: Mexa sempre em movimentos constantes, mas suaves. O atrito controlado entre os grãos é o que cria a emulsão sedosa."
        };
      case 2:
        return {
          title: "O Equipamento do Chef",
          subtitle: "A panela, a colher furada e o controle de calor ideal.",
          text: "Para um risoto uniforme, prefira panelas de fundo triplo ou ferro fundido esmaltado, que distribuem o calor de forma homogênea. A colher de madeira tradicional ou de silicone de alta qualidade com furo no meio (colher de risoto) é indispensável para oxigenar a preparação enquanto mistura os grãos sem quebrá-los.",
          tip: "Dica do Chef: Evite panelas muito finas. Elas criam pontos quentes que queimam o fundo enquanto o topo continua cru."
        };
      case 3:
        return {
          title: "A Anatomia e Selagem do Grão",
          subtitle: "Por que a tostatura inicial protege a estrutura do arroz.",
          text: "O arroz para risoto deve ser rico em amido e resistente. O grão Carnaroli é o rei da resistência, mantendo-se perfeitamente al dente. A etapa da 'tostatura' (tostar o arroz na manteiga ou a seco antes de deitar os líquidos) cria uma casca protetora que impede o grão de rachar ou empapar durante a absorção lenta do caldo.",
          tip: "Dica do Chef: A tostatura está perfeita quando você encosta a mão nos grãos na panela e eles estão tão quentes que você não consegue segurá-los."
        };
      case 4:
        return {
          title: "O Valor do Frescor",
          subtitle: "Como os insumos naturais potencializam os aromas sutis do prato.",
          text: "Risoto é um prato de simplicidade elegante, onde cada ingrediente brilha por si só. Ervas colhidas na hora, cogumelos frescos, manteiga de boa procedência e queijos recém-ralados fazem toda a diferença. Insumos industriais ou processados trazem excesso de sódio e conservantes que mascaram a delicadeza do arroz.",
          tip: "Dica do Chef: Use sempre queijo Parmigiano ou Grana Padano ralado na hora. O queijo de pacotinho já perdeu toda a gordura natural e aroma."
        };
      case 5:
        return {
          title: "A Alquimia da Acidez",
          subtitle: "A sfumatura ideal para equilibrar a gordura da mantecatura.",
          text: "A acidez do vinho branco seco de boa qualidade limpa as papilas gustativas e corta a untuosidade da manteiga e do queijo. A técnica da 'sfumatura' consiste em deitar o vinho sobre o arroz bem quente e tostado, deixando o álcool evaporar completamente e retendo apenas as notas frutadas e a acidez essencial.",
          tip: "Dica do Chef: Nunca use vinhos de baixa qualidade ou suaves para cozinhar. Se você não beberia o vinho na taça, não coloque na sua panela."
        };
      case 6:
        return {
          title: "A Alma do Risoto",
          subtitle: "Extração lenta de aromas com a clássica base aromática (mirepoix).",
          text: "O risoto absorve o caldo à medida que cozinha, logo, se seu caldo for ruim, seu risoto também será. Um bom caldo clássico de vegetais leva cebola, cenoura e salsão cozidos lentamente. O caldo deve ser mantido fervendo suavemente ao lado da panela: se adicionado frio, ele interrompe o cozimento e danifica a textura.",
          tip: "Dica do Chef: Nunca use caldos em tablete! Eles são ricos em sal e realçadores artificiais que arruínam o sabor sutil do risoto."
        };
      case 7:
        return {
          title: "Pratos de Assinatura de Sucesso",
          subtitle: "Combinações consagradas e fáceis de reproduzir em casa.",
          text: "Nossas receitas unem o melhor da tradição italiana com ingredientes acessíveis. Aprenda a equilibrar os sabores marcantes do Risoto Carbonara (bacon crocante com emulsão de gemas e queijo), a sofisticação do Risoto de Funghi Secchi e o frescor cítrico do Risoto de Limão Siciliano com Camarões.",
          tip: "Dica do Chef: Siga rigorosamente as proporções de líquido para arroz para garantir que o grão atinja o ponto perfeito de cozimento."
        };
      case 8:
        return {
          title: "A Arte de Servir 'All'Onda'",
          subtitle: "Consistência perfeita, escolha dos pratos e toque de mestre.",
          text: "O verdadeiro risoto não fica empilhado como uma montanha, nem escorre água como sopa. Ele deve ser fluido, formando ondas suaves ao sacudir o prato (all'onda). Sirva imediatamente em pratos planos aquecidos para manter a cremosidade, finalizando com raspas de limão ou brotos frescos.",
          tip: "Dica do Chef: Bata levemente com a palma da mão no fundo do prato para fazer o risoto se espalhar uniformemente de forma elegante."
        };
      default:
        return {
          title: "Conteúdo Exclusivo",
          subtitle: "Detalhes culinários avançados",
          text: "Aprenda tudo com riqueza de detalhes, técnicas explicadas passo a passo e belíssimas ilustrações.",
          tip: "Aprecie sem moderação!"
        };
    }
  };

  return (
    <section id="chapters" className="py-20 md:py-28 bg-brand-dark/95 relative overflow-hidden">
      
      {/* Background visual element */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange/10 rounded-full border border-brand-orange/20">
            <BookOpen className="w-3.5 h-3.5 text-brand-orange" />
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Grade Curatorial</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Conteúdo Detalhado do eBook
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Navegue pelos capítulos estruturados e clique em qualquer um deles para abrir um <span className="text-white font-semibold">exemplo interativo das páginas internas</span> do livro.
          </p>
        </div>

        {/* Chapters Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.id}
              onClick={() => setSelectedChapterId(chapter.id)}
              className="group p-6 bg-brand-card hover:bg-neutral-900 border border-neutral-800 hover:border-brand-orange/40 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-full">
                    CAPÍTULO {chapter.number}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800/60 flex items-center justify-center text-neutral-500 group-hover:text-brand-orange group-hover:border-brand-orange/20 transition-colors">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-white group-hover:text-brand-orange transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800/40 mt-4 flex items-center gap-1.5 text-[11px] text-brand-orange font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Visualizar página interna</span>
                <CornerDownRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Internal Page Preview Overlay Modal */}
      <AnimatePresence>
        {selectedChapterId !== null && selectedChapter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedChapterId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Book Page Content */}
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Header inside the book preview */}
              <div className="flex items-center justify-between px-6 py-4 bg-neutral-900/40 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-brand-orange" />
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                    Página Interna • Capítulo {selectedChapter.number}
                  </span>
                </div>
                <button
                  id="close-chapter-preview"
                  onClick={() => setSelectedChapterId(null)}
                  className="p-1 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body representing an open book layout */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left Column: Stunning high-resolution culinary photo representing the chapter */}
                  <div className="lg:col-span-5 relative flex flex-col">
                    <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-lg flex-1 min-h-[220px]">
                      <img
                        src={getChapterImage(selectedChapter.id)}
                        alt={selectedChapter.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                      
                      {/* Chapter identifier badge */}
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-full">
                        <UtensilsCrossed className="w-3.5 h-3.5 text-brand-orange" />
                        <span className="text-[10px] uppercase font-bold text-white tracking-widest">
                          Zachi Gourmet
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Editorial gourmet content */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-xs text-brand-orange uppercase font-bold tracking-widest">
                          {selectedChapter.title}
                        </span>
                        <h4 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                          {getChapterMockupContent(selectedChapter.id).title}
                        </h4>
                        <p className="text-xs text-neutral-400 italic font-medium">
                          {getChapterMockupContent(selectedChapter.id).subtitle}
                        </p>
                      </div>

                      <div className="text-neutral-300 text-xs sm:text-sm leading-relaxed space-y-4">
                        <p>{getChapterMockupContent(selectedChapter.id).text}</p>
                      </div>
                    </div>

                    {/* Styled Tip Box */}
                    <div className="p-4 bg-brand-orange/5 border border-brand-orange/15 rounded-2xl">
                      <p className="text-xs text-neutral-200">
                        <strong className="text-brand-orange">💡 {getChapterMockupContent(selectedChapter.id).tip.split(":")[0]}:</strong>
                        {getChapterMockupContent(selectedChapter.id).tip.split(":")[1] || ""}
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* Book footer bar */}
              <div className="px-6 py-4 bg-neutral-900/40 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                <span>ZACHI GOURMET © {new Date().getFullYear()}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-brand-orange" /> Volume 1 • Página {selectedChapter.id * 10 + 4}
                </span>
                <span>RISOTOS: TEXTURAS E SABORES</span>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
