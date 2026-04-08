import { Truck, ShieldCheck, RotateCcw, XCircle } from "lucide-react";

export function DeliveryInfo() {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);
  const formatted = deliveryDate.toLocaleDateString("pt-BR", { day: "numeric", month: "short" });

  return (
    <div className="bg-surface-elevated px-4 py-3 mt-2 space-y-2.5">
      <div className="flex items-center gap-3">
        <Truck className="w-5 h-5 text-success shrink-0" />
        <div>
          <p className="text-sm font-semibold text-foreground">Receba até {formatted}</p>
          <p className="text-xs text-success font-bold">Frete grátis</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <RotateCcw className="w-5 h-5 text-muted-foreground shrink-0" />
        <p className="text-sm text-muted-foreground">Devoluções grátis em 30 dias</p>
      </div>
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-muted-foreground shrink-0" />
        <p className="text-sm text-muted-foreground">Garantia de qualidade</p>
      </div>
      <div className="flex items-center gap-3">
        <XCircle className="w-5 h-5 text-muted-foreground shrink-0" />
        <p className="text-sm text-muted-foreground">Cancelamento fácil</p>
      </div>
    </div>
  );
}
