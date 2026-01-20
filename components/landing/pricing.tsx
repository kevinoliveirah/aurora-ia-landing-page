import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "R$ 0",
    period: "para sempre",
    description: "Perfeito para testar o Aurora IA",
    features: [
      "20 créditos iniciais",
      "Sites simples",
      "Sem refinamento pesado",
      "Suporte básico",
    ],
    buttonText: "Começar grátis",
    popular: false,
  },
  {
    name: "Pro",
    price: "R$ 49",
    period: "por mês",
    description: "Para creators e profissionais",
    features: [
      "200 créditos mensais",
      "Geração incremental",
      "Refino de código completo",
      "Histórico completo",
      "Prioridade normal",
      "Suporte prioritário",
    ],
    buttonText: "Assinar Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    description: "Para equipes e empresas",
    features: [
      "Créditos personalizados",
      "Cache dedicado",
      "IA customizada",
      "SLA garantido",
      "Suporte 24/7",
      "API access",
    ],
    buttonText: "Falar com vendas",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="precos" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Escolha o Plano Ideal para Você
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Créditos controlados, custos previsíveis e geração ilimitada de sites.
            Comece grátis e faça upgrade quando precisar.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border border-border bg-card p-8 ${
                plan.popular
                  ? "border-primary shadow-lg scale-105"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground ml-1">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                variant={plan.popular ? "default" : "outline"}
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Todos os planos incluem suporte técnico e atualizações gratuitas.
          </p>
        </div>
      </div>
    </section>
  );
}