import { ArrowLeft, Share2, ShoppingCart, MoreVertical } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { CartSheet } from "@/components/cart/CartSheet";

export function ProductHeader() {
  const { count } = useCart();

  const handleShare = async () => {
    const shareData = {
      title: "NORISK Soul II Grand Prix South - 40% OFF",
      text: "Capacete NORISK Soul II com 40,75% de desconto! De R$1.011,08 por apenas R$599,00.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copiado!");
      }
    } catch {}
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-surface-elevated px-3 py-2.5 shadow-sm">
      <button className="p-2 rounded-full hover:bg-muted active:scale-95 transition-transform">
        <ArrowLeft className="w-5 h-5 text-foreground" />
      </button>
      <div className="flex items-center gap-1">
        <button onClick={handleShare} className="p-2 rounded-full hover:bg-muted active:scale-95 transition-transform">
          <Share2 className="w-5 h-5 text-foreground" />
        </button>
        <CartSheet>
          <button className="p-2 rounded-full hover:bg-muted active:scale-95 transition-transform relative">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-sale text-sale-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </CartSheet>
        <button className="p-2 rounded-full hover:bg-muted active:scale-95 transition-transform">
          <MoreVertical className="w-5 h-5 text-foreground" />
        </button>
      </div>
    </header>
  );
}
