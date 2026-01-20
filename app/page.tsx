import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Problem } from "@/components/landing/problem";
import { Solution } from "@/components/landing/solution";
import { HowItWorks } from "@/components/landing/how-it-works";
import { WhatYouCanCreate } from "@/components/landing/what-you-can-create";
import { Technologies } from "@/components/landing/technologies";
import { Differentials } from "@/components/landing/differentials";
import { Pricing } from "@/components/landing/pricing";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Hero />
        <Problem />
        <Solution />
        <section id="como-funciona">
          <HowItWorks />
        </section>
        <WhatYouCanCreate />
        <section id="tecnologias">
          <Technologies />
        </section>
        <section id="diferenciais">
          <Differentials />
        </section>
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
