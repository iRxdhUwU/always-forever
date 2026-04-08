import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

export function PriceBlock() {
  const [time, setTime] = useState({ h: 2, m: 47, s: 33 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 0, m: 0, s: 0 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="bg-sale text-sale-foreground px-4 py-3">
      <div className="flex items-center gap-2 mb-1">
        <Zap className="w-4 h-4 fill-current" />
        <span className="text-xs font-bold uppercase tracking-wider">Oferta Relâmpago</span>
        <div className="ml-auto flex items-center gap-1 text-xs font-mono font-bold">
          <span className="bg-foreground/20 rounded px-1.5 py-0.5">{pad(time.h)}</span>
          <span>:</span>
          <span className="bg-foreground/20 rounded px-1.5 py-0.5">{pad(time.m)}</span>
          <span>:</span>
          <span className="bg-foreground/20 rounded px-1.5 py-0.5">{pad(time.s)}</span>
        </div>
      </div>
      <div className="flex items-end gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-urgent text-urgent-foreground text-xs font-extrabold px-2 py-0.5 rounded">-40,75%</span>
            <span className="text-sale-foreground/70 line-through text-sm">R$ 1.011,08</span>
          </div>
          <span className="text-3xl font-extrabold tracking-tight">R$ 599,00</span>
        </div>
      </div>
      <div className="mt-2 flex gap-2">
        <span className="bg-sale-foreground/20 text-xs font-semibold px-2.5 py-1 rounded-full">Economize R$ 412,08</span>
        <span className="bg-sale-foreground/20 text-xs font-semibold px-2.5 py-1 rounded-full">40,75% de desconto</span>
      </div>
    </div>
  );
}
