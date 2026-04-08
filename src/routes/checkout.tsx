import { createFileRoute } from "@tanstack/react-router";
import { CheckoutProvider, useCheckout } from "@/components/checkout/CheckoutContext";
import { StepSelection } from "@/components/checkout/StepSelection";
import { StepDelivery } from "@/components/checkout/StepDelivery";
import { StepPayment } from "@/components/checkout/StepPayment";
import { StepPix } from "@/components/checkout/StepPix";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({
    meta: [
      { title: "Checkout - NORISK Soul II" },
      { name: "description", content: "Finalize sua compra do capacete NORISK Soul II Grand Prix South Africa." },
    ],
  }),
});

function CheckoutPage() {
  return (
    <CheckoutProvider>
      <div className="max-w-lg mx-auto">
        <CheckoutSteps />
      </div>
    </CheckoutProvider>
  );
}

function CheckoutSteps() {
  const { step } = useCheckout();

  switch (step) {
    case "selection":
      return <StepSelection />;
    case "delivery":
      return <StepDelivery />;
    case "payment":
      return <StepPayment />;
    case "pix":
      return <StepPix />;
  }
}
