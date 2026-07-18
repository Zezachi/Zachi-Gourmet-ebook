import { ShieldCheck, Check, Sparkles, CreditCard, QrCode, Barcode } from "lucide-react";

interface OfferCardProps {
  onOpenCheckout: () => void;
}

export default function OfferCard({ onOpenCheckout }: OfferCardProps) {
  const listItems = [
    "Ebook completo - Volume 1 (Acesso Vitalício)",
    "Guia de caldos aromáticos do zero",
    "Segredos da mantecatura emulsionada",
    "Compatibilidade total (Celular, Tablet, PC)",
    "Garantia incondicional de 7 dias",
    "Download e leitura imediatos"
  ];

  return (
    <section id="offer" className="py-20 md:py-28 bg-brand-dark/95 relative overflow-hidden">
      {/* Dynamic background lighting */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Pitch text */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">Oportunidade Única</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Comece a cozinhar como um chef hoje
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
            Tenha acesso instantâneo às técnicas secretas dos melhores restaurantes italianos por uma fração do custo de um único risoto pronto.
          </p>
        </div>

        {/* Core Pricing Card */}
        <div className="bg-brand-card border-2 border-brand-orange/40 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group hover:border-brand-orange/60 transition-colors duration-500">
          
          {/* Popular Tag */}
          <div className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold tracking-widest px-8 py-2.5 rounded-bl-3xl uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3 fill-white" />
            Oferta de Lançamento
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left side items checkmarks */}
            <div className="md:col-span-7 space-y-6">
              <h3 className="font-display font-black text-xl text-white">
                O que está incluso no seu acesso:
              </h3>
              
              <ul className="space-y-3">
                {listItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right side pricing grid */}
            <div className="md:col-span-5 flex flex-col items-center md:items-end text-center md:text-right space-y-6 md:border-l md:border-neutral-800/80 md:pl-8">
              <div className="space-y-1.5">
                <span className="text-xs text-neutral-500 line-through tracking-wider block">
                  De R$ 69,90
                </span>
                
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-brand-orange tracking-widest block">Por apenas</span>
                  <div className="flex items-baseline justify-center md:justify-end gap-1 text-white">
                    <span className="font-display font-black text-xl">R$</span>
                    <span className="font-display font-black text-5xl sm:text-6xl text-white tracking-tighter">
                      24,90
                    </span>
                  </div>
                </div>
                
                <span className="text-[10px] text-neutral-400 block mt-1">
                  Pagamento único • Sem assinaturas recorrentes
                </span>
              </div>

              {/* Mega CTA Button */}
              <button
                id="cta-offer-btn"
                onClick={onOpenCheckout}
                className="animate-pulse-subtle w-full py-4.5 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-2xl font-display font-bold text-xs tracking-widest transition-all shadow-xl shadow-brand-orange/20 cursor-pointer uppercase"
              >
                QUERO MEU EBOOK
              </button>

              {/* Supported payment icons */}
              <div className="space-y-2 w-full text-center md:text-right">
                <span className="text-[9px] uppercase tracking-wider text-neutral-500 block font-semibold">Formas de Pagamento Aceitas</span>
                <div className="flex items-center justify-center md:justify-end gap-3 text-neutral-400 text-xs">
                  <span className="flex items-center gap-1">
                    <QrCode className="w-3.5 h-3.5 text-neutral-400" />
                    Pix
                  </span>
                  <span className="flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5 text-neutral-400" />
                    Cartão
                  </span>
                  <span className="flex items-center gap-1">
                    <Barcode className="w-3.5 h-3.5 text-neutral-400" />
                    Boleto
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Guarantee stamp */}
          <div className="border-t border-neutral-800/60 mt-8 pt-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left text-xs text-neutral-400">
            <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
                Garantia Incondicional de 7 Dias
              </h4>
              <p className="text-[11px] leading-relaxed mt-0.5">
                Sua satisfação ou seu dinheiro de volta. Se você ler o eBook e achar que as técnicas do Chef Zé Zachi não melhoraram a cremosidade dos seus risotos, basta solicitar o reembolso na plataforma de pagamento em até 7 dias. Sem burocracia.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
