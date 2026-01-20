"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          {/* Background glow */}
          <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full" />

          <div className="relative p-8 sm:p-12 rounded-2xl bg-card border border-border">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Pronto para acelerar seu desenvolvimento?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Comece a gerar projetos profissionais em minutos. Sem configuração
              complexa, sem curva de aprendizado.
            </p>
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
                Falar com especialista
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Comece grátis. Sem cartão de crédito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
