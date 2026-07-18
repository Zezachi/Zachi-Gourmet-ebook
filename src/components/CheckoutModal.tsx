import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  CreditCard, 
  QrCode, 
  Barcode, 
  CheckCircle, 
  Download, 
  Lock, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Copy, 
  Check 
} from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PaymentMethod = "pix" | "card" | "boleto";

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [method, setMethod] = useState<PaymentMethod>("pix");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // PIX state
  const [pixCopied, setPixCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  
  // Card state
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardFocused, setCardFocused] = useState<"front" | "back">("front");

  // Boleto state
  const [boletoCopied, setBoletoCopied] = useState(false);

  // Email capture (from the buyer)
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");

  // PIX countdown
  useEffect(() => {
    if (!isOpen || isSuccess || method !== "pix") return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 600));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, isSuccess, method]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText("00020101021226830014br.gov.bcb.pix2561api.pix.zachigourmet.com.br/v2/cob/98231574829375839210520400005303986540524.905802BR5913Zachi Gourmet6009Sao Paulo62070503***6304ED1A");
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2000);
  };

  const handleCopyBoleto = () => {
    navigator.clipboard.writeText("34191.79001 01043.513184 91020.150008 7 97810000002490");
    setBoletoCopied(true);
    setTimeout(() => setBoletoCopied(false), 2000);
  };

  const handleCardNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(" ") : "";
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }
    setCardExpiry(value);
  };

  const handleCvvChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCardCvv(value);
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) {
      alert("Por favor, preencha seu nome e e-mail.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  // Mock download of eBook
  const triggerDownload = () => {
    const content = "Obrigado por adquirir o eBook 'Risotos - A Maestria Culinária das Texturas e Sabores'!\nEste é um arquivo simulado de entrega para o e-mail: " + email;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Risotos_ZachiGourmet_Volume1.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          id="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          id="checkout-modal-content"
          initial={{ scale: 0.9, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 30, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-2xl bg-brand-card border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-orange" />
              <h3 className="font-display font-bold text-lg text-white">Finalizar Pedido</h3>
            </div>
            <button
              id="close-checkout"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {!isSuccess ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                
                {/* Book Summary Card */}
                <div className="flex gap-4 p-4 bg-neutral-900/50 rounded-2xl border border-neutral-800/60">
                  <div className="w-16 h-20 rounded bg-neutral-800 overflow-hidden relative shadow-md flex-shrink-0">
                    <img 
                      src="/src/assets/images/ebook_cover_1784372209027.jpg" 
                      alt="Risotos" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-sm text-white line-clamp-1">
                        Risotos: A maestria culinária
                      </h4>
                      <p className="text-xs text-neutral-400">Volume 1 • Entrega Digital Imediata</p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm line-through text-neutral-500">R$ 69,90</span>
                      <span className="font-display font-bold text-base text-brand-orange">R$ 24,90</span>
                    </div>
                  </div>
                </div>

                {/* Buyer Information */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Dados de Acesso</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">Seu Nome Completo</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: João Silva"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-sm text-white outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">E-mail para Receber o eBook</label>
                      <input
                        type="email"
                        required
                        placeholder="Ex: joao@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-sm text-white outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Selection Tabs */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Forma de Pagamento</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      id="pay-pix"
                      type="button"
                      onClick={() => setMethod("pix")}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all text-xs font-medium ${
                        method === "pix"
                          ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700"
                      }`}
                    >
                      <QrCode className="w-5 h-5" />
                      PIX
                    </button>
                    <button
                      id="pay-card"
                      type="button"
                      onClick={() => setMethod("card")}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all text-xs font-medium ${
                        method === "card"
                          ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700"
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      Cartão
                    </button>
                    <button
                      id="pay-boleto"
                      type="button"
                      onClick={() => setMethod("boleto")}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all text-xs font-medium ${
                        method === "boleto"
                          ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700"
                      }`}
                    >
                      <Barcode className="w-5 h-5" />
                      Boleto
                    </button>
                  </div>
                </div>

                {/* Tab Contents */}
                <div className="p-4 bg-neutral-900/40 border border-neutral-800/80 rounded-2xl">
                  {method === "pix" && (
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-2 bg-white rounded-2xl w-40 h-40 flex items-center justify-center relative shadow-inner">
                        {/* Mock QR Code representation */}
                        <div className="w-full h-full border-4 border-double border-neutral-800 p-2 flex flex-col justify-between items-center text-black">
                          <div className="flex justify-between w-full">
                            <div className="w-8 h-8 bg-black"></div>
                            <div className="w-8 h-8 bg-black"></div>
                          </div>
                          <QrCode className="w-12 h-12 text-black my-auto" />
                          <div className="flex justify-between w-full">
                            <div className="w-8 h-8 bg-black"></div>
                            <div className="w-3 h-3 rounded-full bg-brand-orange animate-ping"></div>
                            <div className="w-8 h-8 bg-black"></div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-orange bg-brand-orange/10 px-3 py-1.5 rounded-full">
                          <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "8s" }} />
                          QR Code expira em: <span className="font-mono">{formatTime(timeLeft)}</span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-2">
                          Abra o aplicativo do seu banco, escolha "Pagar com Pix" e aponte a câmera para o QR Code.
                        </p>
                      </div>

                      <div className="w-full flex gap-2">
                        <button
                          type="button"
                          onClick={handleCopyPix}
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl text-xs font-semibold text-white transition-colors"
                        >
                          {pixCopied ? (
                            <>
                              <Check className="w-4 h-4 text-emerald-400" /> Pix Copiado!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" /> Copiar Código Pix Copia e Cola
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {method === "card" && (
                    <div className="space-y-5">
                      {/* Interactive Credit Card */}
                      <div className="perspective-1000 w-full max-w-[340px] mx-auto h-[200px] relative">
                        <motion.div
                          animate={{ rotateY: cardFocused === "back" ? 180 : 0 }}
                          transition={{ duration: 0.6 }}
                          className="w-full h-full absolute style-3d transform-gpu"
                        >
                          {/* Front Side */}
                          <div className="backface-hidden absolute inset-0 rounded-2xl p-5 bg-gradient-to-br from-neutral-800 to-neutral-950 border border-neutral-700 flex flex-col justify-between text-white shadow-xl">
                            <div className="flex justify-between items-start">
                              <div className="w-10 h-7 rounded bg-amber-400/80 opacity-90 relative overflow-hidden flex items-center justify-center">
                                <div className="absolute inset-1 border border-amber-600/30 rounded grid grid-cols-3 gap-0.5">
                                  <div className="border-r border-amber-600/30"></div>
                                  <div className="border-r border-amber-600/30"></div>
                                  <div></div>
                                </div>
                              </div>
                              <CreditCard className="w-8 h-8 text-neutral-400" />
                            </div>
                            <div className="font-mono text-lg tracking-widest text-center py-2 text-neutral-100">
                              {cardNumber || "•••• •••• •••• ••••"}
                            </div>
                            <div className="flex justify-between items-end text-[10px]">
                              <div>
                                <span className="block text-neutral-500 uppercase">Titular</span>
                                <span className="font-mono font-bold text-xs truncate max-w-[150px] uppercase block">
                                  {cardName || "NOME NO CARTÃO"}
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="block text-neutral-500 uppercase">Validade</span>
                                <span className="font-mono font-bold text-xs block">
                                  {cardExpiry || "MM/AA"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Back Side */}
                          <div className="backface-hidden absolute inset-0 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-950 border border-neutral-700 flex flex-col justify-between text-white shadow-xl rotate-y-180">
                            <div className="w-full h-10 bg-black mt-4"></div>
                            <div className="px-5">
                              <span className="text-[8px] text-neutral-400 uppercase block mb-1">Assinatura autorizada / CVV</span>
                              <div className="w-full h-8 bg-neutral-100 rounded flex justify-end items-center px-3">
                                <span className="font-mono text-black font-bold tracking-widest italic text-sm">
                                  {cardCvv || "•••"}
                                </span>
                              </div>
                            </div>
                            <div className="p-5 text-[8px] text-neutral-500 text-center">
                              Zachi Gourmet Merchant Services. Compra 100% Segura.
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Card Inputs */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-neutral-400 mb-1">Número do Cartão</label>
                          <input
                            type="text"
                            required={method === "card"}
                            placeholder="0000 0000 0000 0000"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            onFocus={() => setCardFocused("front")}
                            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-neutral-400 mb-1">Nome Impresso no Cartão</label>
                          <input
                            type="text"
                            required={method === "card"}
                            placeholder="Como está escrito no cartão"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            onFocus={() => setCardFocused("front")}
                            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-xs text-white outline-none uppercase"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-neutral-400 mb-1">Validade</label>
                            <input
                              type="text"
                              required={method === "card"}
                              placeholder="MM/AA"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              onFocus={() => setCardFocused("front")}
                              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-xs text-white outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-neutral-400 mb-1">Código de Segurança (CVV)</label>
                            <input
                              type="text"
                              required={method === "card"}
                              placeholder="123"
                              value={cardCvv}
                              onChange={handleCvvChange}
                              onFocus={() => setCardFocused("back")}
                              onBlur={() => setCardFocused("front")}
                              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 focus:border-brand-orange rounded-xl text-xs text-white outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {method === "boleto" && (
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-2xl w-full flex flex-col items-center py-6">
                        <Barcode className="w-16 h-12 text-neutral-400 mb-2" />
                        <h5 className="font-bold text-sm text-white">Boleto Bancário</h5>
                        <p className="text-xs text-neutral-400 max-w-sm mt-1">
                          A confirmação do boleto costuma levar de 1 a 2 dias úteis. Após o processamento, o e-book será enviado ao seu e-mail.
                        </p>
                      </div>
                      <div className="w-full space-y-2">
                        <div className="bg-neutral-950 px-3 py-2 rounded-xl border border-neutral-800 text-center font-mono text-[11px] text-neutral-300 select-all break-all">
                          34191.79001 01043.513184 91020.150008 7 97810000002490
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyBoleto}
                          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl text-xs font-semibold text-white transition-colors"
                        >
                          {boletoCopied ? (
                            <>
                              <Check className="w-4 h-4 text-emerald-400" /> Boleto Copiado!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" /> Copiar Código de Barras
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Secure seals and payment button */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-center gap-6 text-[10px] text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-emerald-500" />
                      Pagamento Criptografado
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-500" />
                      Garantia de 7 Dias
                    </span>
                  </div>

                  <button
                    id="submit-payment"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative py-4 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-2xl font-display font-bold text-sm tracking-wide shadow-lg shadow-brand-orange/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : method === "pix" ? (
                      "JÁ EFETUEI O PAGAMENTO PIX"
                    ) : method === "card" ? (
                      "FINALIZAR COMPRA NO CARTÃO"
                    ) : (
                      "GERAR BOLETO BANCÁRIO"
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* Success Screen */
              <motion.div
                id="checkout-success"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center text-center py-8 space-y-6"
              >
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, delay: 0.2 }}
                  >
                    <CheckCircle className="w-20 h-20 text-emerald-500" />
                  </motion.div>
                  <div className="absolute -top-1 -right-1 text-yellow-500 animate-bounce">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-black text-2xl text-white">¡Compra Confirmada!</h4>
                  <p className="text-sm text-neutral-300 max-w-sm">
                    Parabéns, <strong>{fullName}</strong>! Seu pagamento foi processado com sucesso absoluto.
                  </p>
                  <p className="text-xs text-neutral-400">
                    O eBook "Risotos" foi enviado para: <strong className="text-white">{email}</strong>
                  </p>
                </div>

                {/* eBook Mock Cover Preview in Success page */}
                <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 inline-flex items-center gap-4 max-w-sm text-left">
                  <img
                    src="/src/assets/images/ebook_cover_1784372209027.jpg"
                    alt="Ebook Cover"
                    className="w-16 h-20 object-cover rounded shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-display font-bold text-xs text-white">Ebook Volume 1 - Risotos</h5>
                    <p className="text-[11px] text-neutral-400">PDF de Alta Resolução</p>
                    <button
                      id="download-ebook-btn"
                      onClick={triggerDownload}
                      className="mt-2 text-xs text-brand-orange hover:text-white font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Download className="w-3 h-3" /> Baixar PDF agora
                    </button>
                  </div>
                </div>

                <div className="w-full flex flex-col gap-2 pt-4">
                  <button
                    id="finish-checkout-flow"
                    onClick={() => {
                      setIsSuccess(false);
                      onClose();
                    }}
                    className="w-full py-3.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl text-xs font-semibold tracking-wide transition-colors"
                  >
                    VOLTAR PARA A PÁGINA
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
