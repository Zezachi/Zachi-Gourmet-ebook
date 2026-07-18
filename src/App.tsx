import { useState } from "react";
import Header from "./components/Header";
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

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans antialiased overflow-x-hidden selection:bg-brand-orange selection:text-white">
      {/* Navigation Top Header */}
      <Header onOpenCheckout={handleOpenCheckout} />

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
