import { Layout, Building2, LayoutDashboard, Globe } from "lucide-react";

const projects = [
  {
    icon: Layout,
    title: "Landing Pages",
    description:
      "Páginas de conversão otimizadas para captura de leads e vendas.",
    example: "Páginas de produto, waitlist, pré-lançamento",
  },
  {
    icon: Building2,
    title: "Sites Institucionais",
    description: "Sites corporativos profissionais com múltiplas páginas.",
    example: "Sobre, serviços, contato, blog",
  },
  {
    icon: LayoutDashboard,
    title: "SaaS com Dashboard",
    description: "Aplicações completas com autenticação e painel admin.",
    example: "Login, dashboard, CRUD, relatórios",
  },
  {
    icon: Globe,
    title: "Aplicações Web Completas",
    description: "Sistemas robustos com banco de dados e API.",
    example: "E-commerce, marketplace, plataformas",
  },
];

export function WhatYouCanCreate() {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
            O Que Você Pode Criar
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Projetos profissionais para qualquer necessidade
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/5 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <project.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <p className="text-sm text-accent/80">
                    <span className="text-muted-foreground">Ex:</span>{" "}
                    {project.example}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
