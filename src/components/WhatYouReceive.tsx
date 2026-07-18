import { CheckCircle2, ShieldCheck, Zap, Laptop, Tablet, Phone, FileText } from "lucide-react";

export default function WhatYouReceive() {
  const deliverables = [
    {
      title: "Ebook completo de Risotos",
      description: "Guia definitivo com mais de 100 páginas de puro conteúdo culinário, técnicas e segredos tradicionais.",
      icon: FileText
    },
    {
      title: "PDF em alta resolução",
      description: "Qualidade fotográfica impecável para visualizar os detalhes dos grãos, caldos e decorações.",
      icon: CheckCircle2
    },
    {
      title: "Download imediato",
      description: "Receba o link diretamente na sua tela e por e-mail no mesmo segundo da confirmação do pagamento.",
      icon: Zap
    },
    {
      title: "Acesso vitalício",
      description: "Estude no seu próprio ritmo. O material é seu para sempre, sem mensalidades ou taxas de expiração.",
      icon: ShieldCheck
    },
  ];

  return (
    <section className="py-20 bg-brand-dark/95 border-t border-neutral-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-card border border-neutral-800 rounded-[2.5rem] p-8 md:p-12 lg:p-16 relative overflow-hidden">
          {/* Decorative faint orange light in background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left side text and title */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block">Entrega Completa</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
                Tudo que você recebe ao adquirir o eBook
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Um ecossistema completo de aprendizagem culinária. Acesse de onde quiser, quando quiser, com suporte para múltiplos dispositivos simultaneamente.
              </p>

              {/* Responsive multi-device grid */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">Compatibilidade Total</span>
                <div className="flex items-center gap-4 text-neutral-300">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Phone className="w-4 h-4 text-brand-orange" />
                    <span>Celular</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Tablet className="w-4 h-4 text-brand-orange" />
                    <span>Tablet</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Laptop className="w-4 h-4 text-brand-orange" />
                    <span>Computador</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side deliverables checklist list */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {deliverables.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="p-5 bg-neutral-900/60 border border-neutral-800/80 rounded-2xl flex flex-col justify-between hover:border-brand-orange/20 transition-all group"
                  >
                    <div className="space-y-3">
                      <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange/10 transition-colors">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-orange transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
