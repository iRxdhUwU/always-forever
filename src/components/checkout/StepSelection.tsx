import { useCheckout } from "./CheckoutContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";

const sizes = ["56", "58", "60", "62"];
const UNIT_PRICE = 599;

export function StepSelection() {
  const { data, updateData, setStep } = useCheckout();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <Link to="/">
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </Link>
        <span className="font-semibold text-foreground text-sm">Confirme seu pedido</span>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-card rounded-xl p-4 flex justify-center">
          {data.selectedImage ? (
            <img src={data.selectedImage} alt="Produto selecionado" className="w-48 h-48 object-contain rounded-lg" />
          ) : (
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">
              Sem imagem
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Tamanho</h3>
          <div className="flex gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => updateData({ size: s })}
                className={`w-14 h-14 rounded-xl text-sm font-bold border-2 transition-all ${
                  data.size === s
                    ? "border-sale bg-sale/10 text-sale"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <p className="text-xs text-muted-foreground">Selecionado:</p>
          <p className="text-sm font-semibold text-foreground">
            NORISK Soul II — Tam. {data.size}
          </p>
          <p className="text-lg font-extrabold text-sale mt-1">
            R$ {UNIT_PRICE.toFixed(2).replace(".", ",")}
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-elevated border-t border-border px-4 py-3">
        <Button variant="urgent" className="w-full h-12 rounded-xl text-sm font-bold" onClick={() => setStep("delivery")}>
          Continuar
        </Button>
      </div>
    </div>
  );
}
