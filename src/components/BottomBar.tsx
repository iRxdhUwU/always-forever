import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { getCurrentImage } from "@/components/ImageGallery";
import { useCart } from "@/components/cart/CartContext";

export function BottomBar() {
  const navigate = useNavigate();
  const { addItem, showSuccess } = useCart();

  const handleBuy = () => {
    const img = getCurrentImage();
    sessionStorage.setItem("checkout_image", img);
    navigate({ to: "/checkout" });
  };

  const handleAddToCart = () => {
    const img = getCurrentImage();
    addItem({
      image: img,
      size: "58",
      name: "NORISK Soul II",
      price: 599,
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-elevated border-t border-border px-3 py-2.5 flex gap-2.5">
      <Button
        variant={showSuccess ? "sale" : "cart"}
        className="flex-1 h-12 rounded-xl text-sm gap-2"
        onClick={handleAddToCart}
      >
        {showSuccess ? (
          <>
            <Check className="w-4 h-4" />
            Adicionado!
          </>
        ) : (
          <>
            <ShoppingCart className="w-4 h-4" />
            Adicionar ao carrinho
          </>
        )}
      </Button>
      <Button variant="urgent" className="flex-1 h-12 rounded-xl text-sm flex-col gap-0 leading-tight" onClick={handleBuy}>
        <span className="text-[13px] font-extrabold">Comprar agora</span>
        <span className="text-[11px] font-semibold opacity-90">R$ 599,00</span>
      </Button>
    </div>
  );
}
