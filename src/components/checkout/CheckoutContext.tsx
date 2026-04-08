import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type CheckoutStep = "selection" | "delivery" | "payment" | "pix";

interface CheckoutData {
  selectedImage: string;
  size: string;
  name: string;
  cpf: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
}

interface CheckoutContextType {
  step: CheckoutStep;
  setStep: (step: CheckoutStep) => void;
  data: CheckoutData;
  updateData: (partial: Partial<CheckoutData>) => void;
}

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout must be used within CheckoutProvider");
  return ctx;
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<CheckoutStep>("selection");
  const [data, setData] = useState<CheckoutData>({
    selectedImage: "",
    size: "58",
    name: "",
    cpf: "",
    phone: "",
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  });

  useEffect(() => {
    const img = sessionStorage.getItem("checkout_image") || "";
    if (img) setData((prev) => ({ ...prev, selectedImage: img }));
  }, []);

  const updateData = (partial: Partial<CheckoutData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  return (
    <CheckoutContext.Provider value={{ step, setStep, data, updateData }}>
      {children}
    </CheckoutContext.Provider>
  );
}
