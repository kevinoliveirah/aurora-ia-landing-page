import { Zap, Code2, Layers } from "lucide-react";

const solutions = [
  {
    icon: Zap,
    title: "Geração automática",
    description:
      "Descreva seu projeto em linguagem natural e receba um projeto completo em segundos.",
  },
  {
    icon: Code2,
    title: "Código limpo e editável",
    description:
      "Código bem estruturado, comentado e seguindo as melhores práticas. 100% seu para modificar.",
  },
  {
    icon: Layers,
    title: "Stack profissional",
    description:
      "Next.js, TypeScript, Prisma, PostgreSQL e mais. As mesmas tecnologias usadas por grandes empresas.",
  },
];

export function Solution() {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
              A Solução
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
              Aurora IA automatiza o que você faz de forma repetitiva
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Foque no que realmente importa: lógica de negócio e experiência do
              usuário. Deixe a IA cuidar da estrutura, configuração e código
              base.
            </p>

            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <solution.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{solution.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full" />
            <div className="relative bg-card border border-border rounded-xl p-6 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent text-sm font-bold">1</span>
                  </div>
                  <span className="text-sm">Descreva: {"\"Um SaaS de gestão de tarefas\""}</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent text-sm font-bold">2</span>
                  </div>
                  <span className="text-sm">Stack: Next.js + Prisma + Auth</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/20 border border-accent/30">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <Zap className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <span className="text-sm font-medium">Projeto gerado com sucesso!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
