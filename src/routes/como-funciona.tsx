import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, MessageSquare, CheckCircle2, Star, Briefcase, Users } from "lucide-react";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({ meta: [{ title: "Como Funciona — ServiceHub" }] }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="border-b bg-gradient-to-br from-primary/10 to-brand/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Como funciona</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Uma plataforma simples e segura para contratar serviços ou oferecer seu trabalho.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold"><Users className="inline h-6 w-6 text-primary" /> Para clientes</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-4">
          {[
            { icon: Search, t: "1. Busque", d: "Pesquise por categoria, cidade ou tipo de serviço." },
            { icon: Star, t: "2. Compare", d: "Veja avaliações, preços e portfólio de profissionais." },
            { icon: MessageSquare, t: "3. Contrate", d: "Solicite o atendimento e converse pelo chat." },
            { icon: CheckCircle2, t: "4. Avalie", d: "Acompanhe início e término e avalie ao final." },
          ].map((s) => (
            <Card key={s.t} className="border-2"><CardContent className="p-6">
              <s.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </CardContent></Card>
          ))}
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold"><Briefcase className="inline h-6 w-6 text-brand" /> Para prestadores</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-4">
            {[
              { t: "1. Cadastre-se", d: "Crie seu perfil gratuitamente em minutos." },
              { t: "2. Configure", d: "Defina serviços, preços e área de atendimento." },
              { t: "3. Receba solicitações", d: "Clientes pedem orçamentos diretamente." },
              { t: "4. Cresça", d: "Construa reputação com boas avaliações." },
            ].map((s) => (
              <Card key={s.t} className="border-2"><CardContent className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-brand-foreground font-bold">
                  {s.t.charAt(0)}
                </div>
                <h3 className="mt-3 font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
              </CardContent></Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="lg" className="bg-brand text-brand-foreground hover:bg-brand/90">
              <Link to="/cadastro/prestador">Cadastrar como prestador</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
