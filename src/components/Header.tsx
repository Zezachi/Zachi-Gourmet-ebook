import { Sparkles } from "lucide-react";
import { IMAGES } from "../constants";

interface HeaderProps {
  onOpenCheckout: () => void;
}

export default function Header({ onOpenCheckout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-brand-dark/80 backdrop-blur-md border-b border-neutral-900/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="h-11 w-auto overflow-hidden rounded bg-transparent p-0.5">
            <img 
              src={IMAGES.logo} 
              alt="Zachi Gourmet Logo" 
              className="h-full object-contain filter invert brightness-200"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-display font-black text-sm tracking-widest text-white uppercase block leading-none">
              Zachi
            </span>
            <span className="font-sans font-light text-[10px] tracking-wider text-neutral-400 block mt-0.5 uppercase">
              Gourmet
            </span>
          </div>
        </a>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider text-neutral-400">
          <a href="#benefits" className="hover:text-brand-orange transition-colors">Benefícios</a>
          <a href="#transformation" className="hover:text-brand-orange transition-colors">Antes & Depois</a>
          <a href="#chapters" className="hover:text-brand-orange transition-colors">Conteúdo</a>
          <a href="#author" className="hover:text-brand-orange transition-colors">O Autor</a>
          <a href="#gallery" className="hover:text-brand-orange transition-colors">Galeria</a>
          <a href="#faq" className="hover:text-brand-orange transition-colors">FAQ</a>
        </nav>

        {/* Compact CTA */}
        <div className="flex items-center gap-4">
          <button
            id="header-cta"
            onClick={onOpenCheckout}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-full font-display font-bold text-xs tracking-wider transition-all hover:scale-105 active:scale-95 shadow-md shadow-brand-orange/10"
          >
            <Sparkles className="w-3.5 h-3.5" />
            COMPRAR EBOOK
          </button>
        </div>
      </div>
    </header>
  );
}
