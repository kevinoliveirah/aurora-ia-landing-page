import { Shield, Unlock, History, Check } from "lucide-react";

const differentials = [
  {
    icon: Shield,
    title: "O código é 100% seu",
    description:
      "Diferente de outros builders, você tem propriedade total do código gerado. Exporte, modifique e use como quiser.",
    features: ["Código fonte completo", "Sem marcas d'água", "Licença MIT"],
  },
  {
    icon: Unlock,
    title: "Sem vendor lock-in",
    description:
      "Seu projeto roda em qualquer lugar. Vercel, AWS, DigitalOcean ou seu próprio servidor.",
    features: ["Deploy flexível", "Sem dependências proprietárias", "Portabilidade total"],
  },
  {
    icon: History,
    title: "Histórico de versões",
    description:
      "Acompanhe todas as versões do seu projeto e restaure qualquer estado anterior quando precisar.",
    features: ["Versionamento automático", "Rollback fácil", "Comparação de versões"],
  },
];

export function Differentials() {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
            Diferenciais
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Por que escolher o Aurora IA?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {item.description}
              </p>
              <ul className="space-y-2">
                {item.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
