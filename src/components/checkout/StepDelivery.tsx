import { useCheckout } from "./CheckoutContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft } from "lucide-react";
import { useState, useCallback } from "react";

function maskCPF(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function maskPhone(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function maskCEP(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function Field({
  label,
  field,
  value,
  onChange,
  placeholder,
  className,
  errors,
  inputMode,
}: {
  label: string;
  field: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  errors: Record<string, string>;
  inputMode?: "text" | "numeric" | "tel";
}) {
  return (
    <div className={className}>
      <label className="text-xs font-medium text-muted-foreground mb-1 block">{label}</label>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        className={`rounded-xl h-11 text-sm ${errors[field] ? "border-destructive" : ""}`}
      />
      {errors[field] && <p className="text-xs text-destructive mt-1">{errors[field]}</p>}
    </div>
  );
}

export function StepDelivery() {
  const { data, updateData, setStep } = useCheckout();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loadingCep, setLoadingCep] = useState(false);

  const handleCEP = useCallback(async (raw: string) => {
    const cep = raw.replace(/\D/g, "");
    updateData({ cep: maskCEP(raw) });
    if (cep.length === 8) {
      setLoadingCep(true);
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const json = await res.json();
        if (!json.erro) {
          updateData({
            street: json.logradouro || "",
            neighborhood: json.bairro || "",
            city: json.localidade || "",
            state: json.uf || "",
          });
        }
      } catch {
        // silently fail
      } finally {
        setLoadingCep(false);
      }
    }
  }, [updateData]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = "Obrigatório";
    if (data.cpf.replace(/\D/g, "").length !== 11) e.cpf = "CPF inválido";
    if (data.phone.replace(/\D/g, "").length < 10) e.phone = "Telefone inválido";
    if (data.cep.replace(/\D/g, "").length !== 8) e.cep = "CEP inválido";
    if (!data.street.trim()) e.street = "Obrigatório";
    if (!data.number.trim()) e.number = "Obrigatório";
    if (!data.neighborhood.trim()) e.neighborhood = "Obrigatório";
    if (!data.city.trim()) e.city = "Obrigatório";
    if (!data.state.trim()) e.state = "Obrigatório";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const isFormComplete =
    data.name.trim() !== "" &&
    data.cpf.replace(/\D/g, "").length === 11 &&
    data.phone.replace(/\D/g, "").length >= 10 &&
    data.cep.replace(/\D/g, "").length === 8 &&
    data.street.trim() !== "" &&
    data.number.trim() !== "" &&
    data.neighborhood.trim() !== "" &&
    data.city.trim() !== "" &&
    data.state.trim() !== "";

  const handleContinue = () => {
    if (validate()) setStep("payment");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => setStep("selection")}>
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <span className="font-semibold text-foreground text-sm">Dados de entrega</span>
      </div>

      <div className="p-4 space-y-4">
        <Field label="Nome completo" field="name" value={data.name} onChange={(v) => updateData({ name: v })} placeholder="Seu nome" errors={errors} />
        <Field label="CPF" field="cpf" value={data.cpf} onChange={(v) => updateData({ cpf: maskCPF(v) })} placeholder="000.000.000-00" errors={errors} inputMode="numeric" />
        <Field label="Telefone" field="phone" value={data.phone} onChange={(v) => updateData({ phone: maskPhone(v) })} placeholder="(00) 00000-0000" errors={errors} inputMode="tel" />
        <Field label="CEP" field="cep" value={data.cep} onChange={(v) => handleCEP(v)} placeholder="00000-000" errors={errors} inputMode="numeric" />
        {loadingCep && <p className="text-xs text-muted-foreground">Buscando endereço...</p>}
        <Field label="Rua" field="street" value={data.street} onChange={(v) => updateData({ street: v })} placeholder="Nome da rua" errors={errors} />
        <div className="flex gap-3">
          <Field label="Número" field="number" value={data.number} onChange={(v) => updateData({ number: v })} placeholder="Nº" className="w-1/3" errors={errors} inputMode="numeric" />
          <Field label="Complemento" field="complement" value={data.complement} onChange={(v) => updateData({ complement: v })} placeholder="Apto, bloco..." className="flex-1" errors={errors} />
        </div>
        <Field label="Bairro" field="neighborhood" value={data.neighborhood} onChange={(v) => updateData({ neighborhood: v })} placeholder="Bairro" errors={errors} />
        <div className="flex gap-3">
          <Field label="Cidade" field="city" value={data.city} onChange={(v) => updateData({ city: v })} placeholder="Cidade" className="flex-1" errors={errors} />
          <Field label="Estado" field="state" value={data.state} onChange={(v) => updateData({ state: v.toUpperCase().slice(0, 2) })} placeholder="UF" className="w-20" errors={errors} />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-elevated border-t border-border px-4 py-3">
        <Button variant="urgent" className="w-full h-12 rounded-xl text-sm font-bold" onClick={handleContinue} disabled={!isFormComplete}>
          Continuar para pagamento
        </Button>
      </div>
    </div>
  );
}
