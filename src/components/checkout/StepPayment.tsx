import { useCheckout } from "./CheckoutContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Check } from "lucide-react";

const UNIT_PRICE = 599;

export function StepPayment() {
  const { data, setStep } = useCheckout();
  const formattedTotal = `R$ ${UNIT_PRICE.toFixed(2).replace(".", ",")}`;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => setStep("delivery")}>
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <span className="font-semibold text-foreground text-sm">Pagamento</span>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-card rounded-xl p-4 border border-border space-y-3">
          <h3 className="text-sm font-bold text-foreground">Resumo do pedido</h3>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Produto</span>
            <span className="text-foreground font-medium">NORISK Soul II</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tamanho</span>
            <span className="text-foreground font-medium">Tam. {data.size}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Preço</span>
            <span className="text-sale font-bold">{formattedTotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span className="text-success font-semibold">Grátis</span>
          </div>
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="text-foreground font-bold">Total</span>
            <span className="text-foreground font-extrabold text-lg">{formattedTotal}</span>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-sm font-bold text-foreground mb-2">Entregar em</h3>
          <p className="text-sm text-muted-foreground">
            {data.street}, {data.number}{data.complement ? ` - ${data.complement}` : ""}
          </p>
          <p className="text-sm text-muted-foreground">
            {data.neighborhood} — {data.city}/{data.state}
          </p>
          <p className="text-sm text-muted-foreground">CEP: {data.cep}</p>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-sm font-bold text-foreground mb-3">Forma de pagamento</h3>
          <div className="flex items-center gap-3 p-3 rounded-xl border-2 border-sale bg-sale/10">
            <div className="w-6 h-6 rounded-full bg-sale flex items-center justify-center">
              <Check className="w-4 h-4 text-sale-foreground" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">PIX</p>
              <p className="text-xs text-muted-foreground">Pagamento instantâneo</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-elevated border-t border-border px-4 py-3">
        <Button variant="urgent" className="w-full h-12 rounded-xl text-sm font-bold" onClick={() => setStep("pix")}>
          Finalizar compra — {formattedTotal}
        </Button>
      </div>
    </div>
  );
}
