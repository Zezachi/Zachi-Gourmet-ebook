import { IMAGES } from "../constants";
import { Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-neutral-400 py-12 border-t border-neutral-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-neutral-900/50">
          
          {/* Logo & Slogan */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-auto overflow-hidden rounded bg-transparent">
                <img
                  src={IMAGES.logo}
                  alt="Zachi Gourmet Logo"
                  className="h-full object-contain filter invert brightness-200"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-black text-sm tracking-widest text-white uppercase block leading-none">
                  Zachi
                </span>
                <span className="font-sans font-light text-[9px] tracking-wider text-neutral-400 block mt-0.5 uppercase">
                  Gourmet
                </span>
              </div>
            </div>
            <p className="text-[11px] text-neutral-500 max-w-xs text-center md:text-left leading-relaxed">
              Compartilhando a maestria culinária clássica de maneira simples, prática e acessível.
            </p>
          </div>

          {/* Quick contact and support email */}
          <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
            <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Suporte ao Comprador</span>
            <a
              href="mailto:zachigourmet@gmail.com"
              className="flex items-center gap-2 text-xs font-semibold text-white hover:text-brand-orange transition-colors"
            >
              <Mail className="w-4 h-4 text-brand-orange" />
              zachigourmet@gmail.com
            </a>
          </div>

        </div>

        {/* Centered Brand Logo - original authorized image without any modifications */}
        <div className="flex items-center justify-center py-10 border-b border-neutral-900/50">
          <img
            src={IMAGES.logo}
            alt="Zachi Gourmet Logo"
            className="h-24 w-auto object-contain select-none"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Bottom copyright and disclosures */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-[10px] text-neutral-500 font-mono">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Compra 100% Segura • Política de reembolso garantida</span>
          </div>
          <div>
            <span>© {new Date().getFullYear()} Zachi Gourmet. Todos os direitos reservados.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
