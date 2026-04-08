import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ChevronLeft, Copy, Check, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCheckout } from "./CheckoutContext";
import { PIX_KEY } from "@/config/pix";

export function StepPix() {
  const { setStep } = useCheckout();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [confirmed, setConfirmed] = useState(false);
  const [btnTimer, setBtnTimer] = useState(180);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
      setBtnTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PIX_KEY;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConfirmPayment = () => {
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-success" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-foreground">Pedido registrado!</h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
            Após <span className="font-bold text-foreground">24 horas</span>, nossa equipe entrará em contato para confirmar os detalhes do seu pedido, como entrega e envio do código de rastreio.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            Fique atento às suas mensagens. Agradecemos pela preferência!
          </p>
        </div>
        <Button
          variant="sale"
          className="w-full max-w-xs h-12 rounded-xl text-sm font-bold"
          onClick={() => window.location.href = "/"}
        >
          Voltar à loja
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => setStep("payment")}>
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <span className="font-semibold text-foreground text-sm">Pagamento PIX</span>
      </div>

      <div className="p-4 flex flex-col items-center space-y-6">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 bg-sale/10 text-sale px-4 py-2 rounded-full text-sm font-semibold">
            <Clock className="w-4 h-4" />
            Aguardando pagamento...
          </div>
          <p className="text-sm text-muted-foreground">
            Pague via Pix para confirmar seu pedido
          </p>
          <p className="text-xs text-muted-foreground">
            Pagamento identificado automaticamente
          </p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <QRCodeSVG value={PIX_KEY} size={220} level="M" />
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-urgent" />
          <span className="text-foreground font-medium">
            Expira em{" "}
            <span className="text-urgent font-bold">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </span>
        </div>

        <div className="w-full space-y-3">
          <p className="text-xs text-muted-foreground text-center">Ou copie o código Pix:</p>
          <div className="bg-muted rounded-xl p-3 text-xs text-foreground break-all font-mono leading-relaxed">
            {PIX_KEY}
          </div>
          <Button
            variant="sale"
            className="w-full h-12 rounded-xl text-sm font-bold gap-2"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copiar código PIX
              </>
            )}
          </Button>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border w-full text-center">
          <p className="text-xs text-muted-foreground">Valor total</p>
          <p className="text-2xl font-extrabold text-foreground">R$ 599,00</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-elevated border-t border-border px-4 py-3">
        <Button
          variant="urgent"
          className={`w-full h-12 rounded-xl text-sm font-bold transition-opacity ${btnTimer > 0 ? "opacity-40 cursor-not-allowed" : "opacity-100"}`}
          onClick={handleConfirmPayment}
          disabled={btnTimer > 0}
        >
          {btnTimer > 0
            ? `Aguarde ${Math.floor(btnTimer / 60)}:${String(btnTimer % 60).padStart(2, "0")}...`
            : "Já fiz o pagamento, e agora?"}
        </Button>
      </div>
    </div>
  );
}