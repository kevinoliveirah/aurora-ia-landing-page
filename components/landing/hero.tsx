"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm rounded-full bg-secondary/50 border border-border">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-muted-foreground">
            Plataforma de geração de projetos com IA
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6">
          Transforme ideias em{" "}
          <span className="text-accent">projetos web completos</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
          Descreva seu projeto e deixe a IA gerar código limpo, organizado e
          pronto para produção. Next.js, TypeScript, Prisma e mais.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="text-base px-8 h-12 gap-2">
            Gerar meu projeto agora
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 h-12 bg-transparent"
          >
            Ver demonstração
          </Button>
        </div>

        {/* Code preview mockup */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full opacity-20" />
          <div className="relative bg-card border border-border rounded-xl p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-chart-4/60" />
              <div className="w-3 h-3 rounded-full bg-accent/60" />
              <span className="ml-4 text-xs text-muted-foreground font-mono">
                projeto-gerado.tsx
              </span>
            </div>
            <pre className="text-left text-xs sm:text-sm font-mono overflow-x-auto">
              <code className="text-muted-foreground">
                <span className="text-accent">{"// Projeto gerado pela Aurora IA"}</span>
                {"\n"}
                <span className="text-chart-4">{"import"}</span>
                {" { NextPage } "}
                <span className="text-chart-4">{"from"}</span>
                {" 'next'\n"}
                <span className="text-chart-4">{"import"}</span>
                {" { prisma } "}
                <span className="text-chart-4">{"from"}</span>
                {" '@/lib/prisma'\n\n"}
                <span className="text-chart-4">{"export default"}</span>
                {" "}
                <span className="text-chart-2">{"async function"}</span>
                {" "}
                <span className="text-foreground">{"Dashboard"}</span>
                {"() {\n"}
                {"  "}
                <span className="text-chart-4">{"const"}</span>
                {" data = "}
                <span className="text-chart-4">{"await"}</span>
                {" prisma.user.findMany()\n"}
                {"  "}
                <span className="text-chart-4">{"return"}</span>
                {" <"}
                <span className="text-chart-1">{"DashboardLayout"}</span>
                {" data={data} />\n}"}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
