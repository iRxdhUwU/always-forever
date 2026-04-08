import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function ProductDescription() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-surface-elevated px-4 py-3 mt-2">
      <h2 className="text-base font-bold text-foreground mb-2">Descrição do Produto</h2>
      <div className={`text-sm text-foreground/80 leading-relaxed space-y-2 ${!expanded ? "max-h-24 overflow-hidden relative" : ""}`}>
        <p>
          O <strong>NORISK Soul II Grand Prix South</strong> é o capacete ideal para quem busca segurança, conforto e estilo em um único produto. Com design moderno,
          ele apresenta cores vibrantes e acabamento premium, garantindo destaque por onde você passar.
        </p>
        <p>
          Fabricado com casco em resina termoplástica de alta resistência, oferece proteção máxima contra impactos. 
          O forro interno é removível e lavável, garantindo higiene e praticidade no dia a dia.
        </p>
        <p>
          Sistema de ventilação avançado com múltiplas entradas de ar que proporcionam circulação constante, 
          mantendo o piloto fresco mesmo em dias quentes. A viseira possui tratamento anti-risco e sistema 
          de troca rápida.
        </p>
        <p>
          Peso ultraleve de apenas 1.450g, reduzindo a fadiga em viagens longas. Fechamento com engate 
          micrométrico para ajuste preciso e seguro. Certificação INMETRO garantindo conformidade com todas 
          as normas de segurança brasileiras.
        </p>
        {!expanded && <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-surface-elevated to-transparent" />}
      </div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1 text-sm font-semibold text-sale mt-2"
      >
        {expanded ? "Ver menos" : "Ver mais"}
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
    </div>
  );
}
