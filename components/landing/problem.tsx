import { Clock, RefreshCw, DollarSign } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Tempo perdido com boilerplate",
    description:
      "Horas criando a mesma estrutura de pastas, configurações e setup inicial para cada novo projeto.",
  },
  {
    icon: RefreshCw,
    title: "Repetição infinita",
    description:
      "Login, dashboard, CRUD, autenticação... os mesmos padrões implementados do zero, sempre.",
  },
  {
    icon: DollarSign,
    title: "Alto custo com ferramentas",
    description:
      "Múltiplas assinaturas de ferramentas que fazem apenas parte do trabalho que você precisa.",
  },
];

export function Problem() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
            O Problema
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Desenvolvedores perdem tempo demais com tarefas repetitivas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
