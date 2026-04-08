import { Star } from "lucide-react";

const reviews = [
  { name: "Lucas Souza", time: "há 5 horas", rating: 5, text: "Capacete incrível! Acabamento perfeito, muito leve e confortável. Recomendo demais!", avatar: "LS" },
  { name: "Mariana Costa", time: "há 12 horas", rating: 5, text: "Chegou antes do prazo, embalagem impecável. A pintura é linda, parece muito mais caro do que paguei.", avatar: "MC" },
  { name: "Rafael Oliveira", time: "há 1 dia", rating: 5, text: "Excelente custo-benefício! Ventilação muito boa, uso todo dia e estou muito satisfeito.", avatar: "RO" },
  { name: "Ana Paula", time: "há 2 dias", rating: 4, text: "Muito bonito e leve. Só achei o forro um pouco apertado no início mas depois cedeu.", avatar: "AP" },
  { name: "Carlos Eduardo", time: "há 3 dias", rating: 5, text: "Comprei pra minha esposa e ela amou! Qualidade surpreendente por esse preço. Vou comprar outro pra mim.", avatar: "CE" },
];

export function Reviews() {
  return (
    <div className="bg-surface-elevated px-4 py-3 mt-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-foreground">Avaliações</h2>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-sale text-sale" />
            <span className="text-sm font-bold text-foreground">4.9/5</span>
          </div>
        </div>
        <span className="text-xs text-sale font-semibold">Ver todas &gt;</span>
      </div>

      <div className="space-y-4">
        {reviews.map((r, i) => (
          <div key={i} className="border-b border-border pb-3 last:border-0 last:pb-0">
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                {r.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">{r.name}</span>
                  <span className="text-[11px] text-muted-foreground">{r.time}</span>
                </div>
                <div className="flex gap-0.5 mt-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-3 h-3 ${s <= r.rating ? "fill-sale text-sale" : "text-muted"}`} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
