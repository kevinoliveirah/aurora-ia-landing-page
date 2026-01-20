import { MessageSquare, Settings2, Sparkles, Download } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Descreva o projeto",
    description:
      "Informe o objetivo, público-alvo e tipo de aplicação que você precisa criar.",
  },
  {
    icon: Settings2,
    step: "02",
    title: "Escolha as tecnologias",
    description:
      "Selecione sua stack preferida: Next.js, React, TypeScript, Prisma e mais.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Gere o projeto",
    description:
      "A IA analisa seus requisitos e gera um projeto completo e funcional.",
  },
  {
    icon: Download,
    step: "04",
    title: "Baixe ou continue evoluindo",
    description:
      "Faça download do código ou continue iterando diretamente na plataforma.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
            Como Funciona
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            De ideia a código em 4 passos simples
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <div key={index} className="relative group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-[2px] bg-border" />
              )}

              <div className="relative p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-4xl font-bold text-secondary">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
