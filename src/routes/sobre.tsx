import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Shield, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [{ title: "Sobre — ServiceHub" }] }),
  component: Sobre,
});

function Sobre() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="border-b bg-gradient-to-br from-primary/10 to-brand/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Sobre a ServiceHub</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Conectamos pessoas a profissionais de confiança para transformar a forma como serviços são contratados no Brasil.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">Nossa missão</h2>
          <p className="mt-3 text-muted-foreground">
            Simplificar o acesso a serviços de qualidade, gerando oportunidades para profissionais autônomos
            e empresas locais. Acreditamos que tecnologia pode aproximar pessoas e movimentar a economia.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            { icon: Target, t: "Foco no cliente", d: "Experiência simples e direta." },
            { icon: Shield, t: "Segurança", d: "Profissionais verificados e avaliados." },
            { icon: Heart, t: "Comunidade", d: "Suporte real para prestadores." },
            { icon: TrendingUp, t: "Crescimento", d: "Mais clientes, mais negócios." },
          ].map((v) => (
            <Card key={v.t} className="border-2"><CardContent className="p-6 text-center">
              <v.icon className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-3 font-semibold">{v.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
            </CardContent></Card>
          ))}
        </div>

        <div className="mt-12 grid gap-6 rounded-3xl bg-gradient-to-br from-primary to-brand p-8 text-primary-foreground md:grid-cols-3">
          {[
            { n: "5K+", l: "Profissionais" }, { n: "50K+", l: "Serviços concluídos" }, { n: "4.8", l: "Nota média" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-4xl font-bold">{s.n}</p>
              <p className="mt-1 opacity-90">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
