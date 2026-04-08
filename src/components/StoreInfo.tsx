import { Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StoreInfo() {
  return (
    <div className="bg-surface-elevated px-4 py-3 mt-2 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-sale/10 flex items-center justify-center">
        <Store className="w-5 h-5 text-sale" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-foreground">Pista Livre Oficial</p>
        <p className="text-xs text-muted-foreground">10 produtos • 98% avaliações positivas</p>
      </div>
      <Button variant="outline" size="sm" className="text-sale border-sale hover:bg-sale/5 text-xs font-bold">
        Seguir
      </Button>
    </div>
  );
}
