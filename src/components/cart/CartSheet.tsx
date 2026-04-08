import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { useCart } from "./CartContext";
import { type ReactNode } from "react";

export function CartSheet({ children }: { children: ReactNode }) {
  const { items, removeItem, clearCart, count, total } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-[320px] sm:w-[380px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" /> Carrinho ({count})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
            Carrinho vazio
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-3 py-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 bg-muted rounded-xl p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-contain rounded-lg bg-card" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Tam. {item.size}</p>
                    <p className="text-sm font-bold text-sale">R$ {item.price.toFixed(2).replace(".", ",")}</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="self-start p-1 text-muted-foreground hover:text-destructive">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-extrabold text-foreground text-lg">R$ {total.toFixed(2).replace(".", ",")}</span>
              </div>
              <Button variant="destructive" size="sm" className="w-full gap-2" onClick={clearCart}>
                <Trash2 className="w-4 h-4" /> Limpar carrinho
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
