import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Transformation from "./components/Transformation";
import EbookContent from "./components/EbookContent";
import AuthorSection from "./components/AuthorSection";
import Gallery from "./components/Gallery";
import WhatYouReceive from "./components/WhatYouReceive";
import Testimonials from "./components/Testimonials";
import OfferCard from "./components/OfferCard";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import CheckoutModal from "./components/CheckoutModal";
import { Timer } from "lucide-react";

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const getSaoPauloDate = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/Sao_Paulo",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      };
      return new Intl.DateTimeFormat("pt-BR", options).format(new Date());
    };
    setCurrentDate(getSaoPauloDate());

    // Update every minute to keep it fresh
    const interval = setInterval(() => {
      setCurrentDate(getSaoPauloDate());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans antialiased overflow-x-hidden selection:bg-brand-orange selection:text-white">
      {/* Top Discount Highlight Banner */}
      <div className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-brand-orange/30 shadow-lg py-3 px-4 text-center text-xs sm:text-sm font-semibold tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Timer className="w-4 h-4 text-brand-orange animate-pulse flex-shrink-0" />
          <span>
            Desconto só <span className="text-red-500 font-extrabold uppercase tracking-wider">HOJE</span> nessa página, com a data <span className="font-bold text-brand-orange">{currentDate || "20/07/2026"}</span>.
          </span>
        </div>
      </div>

      {/* Hero Presentation Fold */}
      <Hero onOpenCheckout={handleOpenCheckout} />

      {/* core benefits list */}
      <Benefits />

      {/* antes & depois transformation block */}
      <Transformation />

      {/* chapter and mockup book page indexer */}
      <EbookContent />

      {/* bio of Chef Zé Zachi */}
      <AuthorSection />

      {/* appetizing high-res dish gallery */}
      <Gallery />

      {/* value deliverables list */}
      <WhatYouReceive />

      {/* buyer social proof */}
      <Testimonials />

      {/* purchase offering table card */}
      <OfferCard onOpenCheckout={handleOpenCheckout} />

      {/* query support accordion */}
      <FAQ />

      {/* footer section */}
      <Footer />

      {/* Interactive payment portal checkout */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={handleCloseCheckout} />
    </div>
  );
}
