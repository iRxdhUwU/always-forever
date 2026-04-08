import { createFileRoute } from "@tanstack/react-router";
import { ProductHeader } from "@/components/ProductHeader";
import { ImageGallery } from "@/components/ImageGallery";
import { PriceBlock } from "@/components/PriceBlock";
import { ProductInfo } from "@/components/ProductInfo";
import { DeliveryInfo } from "@/components/DeliveryInfo";
import { Reviews } from "@/components/Reviews";
import { StoreInfo } from "@/components/StoreInfo";
import { ProductDescription } from "@/components/ProductDescription";
import { BottomBar } from "@/components/BottomBar";
import { CartProvider } from "@/components/cart/CartContext";

export const Route = createFileRoute("/")({
  component: ProductPage,
  head: () => ({
    meta: [
      { title: "NORISK Soul II Grand Prix South - 40% OFF" },
      { name: "description", content: "Capacete NORISK Soul II Grand Prix South com 40,75% de desconto. De R$1.011,08 por apenas R$599,00. Frete grátis e entrega rápida." },
    ],
  }),
});

function ProductPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background pb-20 max-w-lg mx-auto">
        <ProductHeader />
        <main className="pt-12">
          <ImageGallery />
          <PriceBlock />
          <ProductInfo />
          <DeliveryInfo />
          <Reviews />
          <StoreInfo />
          <ProductDescription />
        </main>
        <BottomBar />
      </div>
    </CartProvider>
  );
}
