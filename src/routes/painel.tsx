import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { useEffect } from "react";
import { Briefcase, User as UserIcon, Star, Clock, CheckCircle2, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/painel")({
  head: () => ({ meta: [{ title: "Painel — ServiceHub" }] }),
  component: Painel,
});

function Painel() {
  const { user, loading } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/login" });
  }, [user, loading, nav]);

  if (!user) return null;

  const isPrestador = user.role === "prestador";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="border-b bg-gradient-to-r from-primary/5 to-brand/5">
        <div className="container mx-auto flex items-center gap-4 px-4 py-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-brand text-2xl font-bold text-white">
            {user.nome.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">Olá, {user.nome.split(" ")[0]} 👋</h1>
            <div className="mt-1 flex items-center gap-2">
              <Badge className={isPrestador ? "bg-brand/10 text-brand hover:bg-brand/20" : "bg-primary/10 text-primary hover:bg-primary/20"}>
                {isPrestador ? <Briefcase className="mr-1 h-3 w-3" /> : <UserIcon className="mr-1 h-3 w-3" />}
                {isPrestador ? "Prestador" : "Cliente"}
              </Badge>
              <span className="text-sm text-muted-foreground">{user.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-5 md:grid-cols-4">
          {(isPrestador
            ? [
                { icon: MessageSquare, t: "Solicitações", v: "0", d: "Pendentes" },
                { icon: Clock, t: "Em andamento", v: "0", d: "Serviços ativos" },
                { icon: CheckCircle2, t: "Concluídos", v: "0", d: "Histórico" },
                { icon: Star, t: "Avaliação", v: "—", d: "Média geral" },
              ]
            : [
                { icon: MessageSquare, t: "Pedidos abertos", v: "0", d: "Aguardando" },
                { icon: Clock, t: "Em andamento", v: "0", d: "Serviços ativos" },
                { icon: CheckCircle2, t: "Concluídos", v: "0", d: "Histórico" },
                { icon: Star, t: "Avaliações dadas", v: "0", d: "Total" },
              ]
          ).map((s) => (
            <Card key={s.t}><CardContent className="p-5">
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">{s.v}</span>
              </div>
              <p className="mt-3 font-semibold">{s.t}</p>
              <p className="text-xs text-muted-foreground">{s.d}</p>
            </CardContent></Card>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card><CardContent className="p-6">
            <h3 className="font-semibold">{isPrestador ? "Próximos passos" : "Encontre um serviço"}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {isPrestador
                ? "Complete seu perfil e cadastre seus serviços para começar a aparecer no catálogo."
                : "Busque profissionais qualificados perto de você."}
            </p>
            <Button asChild className="mt-4 bg-brand text-brand-foreground hover:bg-brand/90">
              <Link to={isPrestador ? "/painel" : "/catalogo"}>
                {isPrestador ? "Completar perfil" : "Ver catálogo"}
              </Link>
            </Button>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <h3 className="font-semibold">Atividade recente</h3>
            <div className="mt-4 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              Nenhuma atividade ainda.
            </div>
          </CardContent></Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
