import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { User as UserIcon, Briefcase, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/cadastro/")({
  head: () => ({ meta: [{ title: "Cadastro — ServiceHub" }] }),
  component: CadastroEscolha,
});

function CadastroEscolha() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold md:text-4xl">Crie sua conta</h1>
          <p className="mt-2 text-muted-foreground">Escolha como quer usar a ServiceHub.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          <ChoiceCard
            to="/cadastro/cliente"
            icon={UserIcon}
            title="Sou Cliente"
            desc="Quero contratar serviços de profissionais qualificados."
            bullets={["Busque por categoria", "Compare avaliações", "Solicite com segurança"]}
            color="from-primary to-blue-600"
          />
          <ChoiceCard
            to="/cadastro/prestador"
            icon={Briefcase}
            title="Sou Prestador"
            desc="Quero oferecer meus serviços e encontrar novos clientes."
            bullets={["Crie seu perfil", "Receba solicitações", "Gerencie seus serviços"]}
            color="from-brand to-orange-600"
          />
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Já tem conta?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">Entrar</Link>
        </p>
      </div>
      <Footer />
    </div>
  );
}

function ChoiceCard({
  to, icon: Icon, title, desc, bullets, color,
}: {
  to: string; icon: React.ComponentType<{ className?: string }>; title: string; desc: string; bullets: string[]; color: string;
}) {
  return (
    <Link to={to} className="group">
      <Card className="h-full overflow-hidden border-2 transition-all group-hover:-translate-y-1 group-hover:border-primary group-hover:shadow-xl">
        <div className={`h-2 bg-gradient-to-r ${color}`} />
        <CardContent className="p-8">
          <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white`}>
            <Icon className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-bold">{title}</h2>
          <p className="mt-2 text-muted-foreground">{desc}</p>
          <ul className="mt-4 space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {b}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Link>
  );
}
