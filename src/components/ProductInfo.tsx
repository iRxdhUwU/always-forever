import { Star } from "lucide-react";

export function ProductInfo() {
  return (
    <div className="bg-surface-elevated px-4 py-3">
      <h1 className="text-base font-bold text-foreground leading-tight">
        NORISK Soul II Grand Prix South - Capacete Fechado Masculino
      </h1>
      <div className="flex items-center gap-2 mt-2">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i <= 4 ? "fill-sale text-sale" : "fill-sale/50 text-sale/50"}`}
            />
          ))}
        </div>
        <span className="text-sm font-bold text-foreground">4.9</span>
        <span className="text-xs text-muted-foreground">(2.745 avaliações)</span>
        <span className="text-xs text-muted-foreground ml-auto">8.432 vendidos</span>
      </div>
    </div>
  );
}
