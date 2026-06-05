import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search, Sparkles, Zap, Wrench, Paintbrush, Leaf, Hammer, Laptop,
  Scissors, GraduationCap, Truck, Star, ShieldCheck, Clock, MessageSquare,
  CheckCircle2, ArrowRight, MapPin
} from "lucide-react";
import { categorias, prestadores } from "@/lib/data";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ServiceHub — Encontre profissionais de confiança" },
      { name: "description", content: "Plataforma que conecta clientes a prestadores de serviços autônomos e empresas especializadas." },
    ],
  }),
  component: Home,
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, Zap, Wrench, Paintbrush, Leaf, Hammer, Laptop, Scissors, GraduationCap, Truck,
};

function Home() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const topo = prestadores.slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/catalogo", search: { q } as never });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-brand/10" />
        <div className="absolute -top-32 -right-20 -z-10 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />

        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <Badge variant="secondary" className="w-fit gap-1 bg-brand/10 text-brand hover:bg-brand/20">
              <Sparkles className="h-3 w-3" /> +5 mil profissionais verificados
            </Badge>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
              Encontre o <span className="text-primary">profissional certo</span> para o que você precisa.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              Da elétrica à beleza, conectamos você com prestadores de confiança em poucos cliques.
              Compare avaliações, preços e contrate com segurança.
            </p>

            <form onSubmit={handleSearch} className="mt-8 flex gap-2 rounded-xl border bg-card p-2 shadow-lg">
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="O que você precisa? Ex: eletricista, diarista..."
                  className="border-0 shadow-none focus-visible:ring-0"
                />
              </div>
              <Button type="submit" size="lg" className="bg-brand text-brand-foreground hover:bg-brand/90">
                Buscar
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> Profissionais verificados
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-4 w-4 text-brand" /> Avaliações reais
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" /> Resposta rápida
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute inset-0 rotate-3 rounded-3xl bg-gradient-to-br from-primary to-brand opacity-20" />
            <div className="relative rounded-3xl border bg-card p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Profissionais em destaque</h3>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Top rated</Badge>
              </div>
              <div className="mt-4 space-y-3">
                {topo.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex items-center gap-3 rounded-xl border bg-background p-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand text-sm font-semibold text-white">
                      {p.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{p.nome}</p>
                        {p.verificado && <ShieldCheck className="h-4 w-4 text-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground">{p.categoria} • {p.cidade}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-3 w-3 fill-brand text-brand" />
                        <span className="font-semibold">{p.nota}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">R$ {p.precoBase}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Categorias populares</h2>
            <p className="mt-2 text-muted-foreground">Explore os serviços mais buscados na plataforma.</p>
          </div>
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link to="/catalogo">Ver tudo <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categorias.map((c) => {
            const Icon = ICONS[c.icone] || Sparkles;
            return (
              <Link
                key={c.slug}
                to="/catalogo"
                search={{ categoria: c.slug } as never}
                className="group relative overflow-hidden rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.cor} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-semibold">{c.nome}</p>
                <p className="mt-1 text-xs text-muted-foreground">Ver profissionais</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Como funciona</Badge>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Contrate em 3 passos simples</h2>
            <p className="mt-2 text-muted-foreground">
              Do pedido à avaliação, tudo em uma experiência fluida.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "1", t: "Busque e compare", d: "Encontre profissionais por categoria, cidade e avaliação.", icon: Search },
              { n: "2", t: "Solicite o serviço", d: "Envie sua solicitação e converse direto com o prestador.", icon: MessageSquare },
              { n: "3", t: "Receba e avalie", d: "Acompanhe início e término com fotos e deixe sua avaliação.", icon: CheckCircle2 },
            ].map((s) => (
              <Card key={s.n} className="relative overflow-hidden border-2 transition-all hover:border-primary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                      {s.n}
                    </span>
                    <s.icon className="h-6 w-6 text-brand" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Profissionais em destaque */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Profissionais em destaque</h2>
            <p className="mt-2 text-muted-foreground">Os mais bem avaliados pela nossa comunidade.</p>
          </div>
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <Link to="/profissionais">Ver todos</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topo.map((p) => (
            <Card key={p.id} className="group overflow-hidden border transition-all hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand text-base font-semibold text-white">
                      {p.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="font-semibold">{p.nome}</p>
                        {p.verificado && <ShieldCheck className="h-4 w-4 text-primary" />}
                      </div>
                      <p className="text-xs text-muted-foreground">{p.categoria}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Star className="h-3 w-3 fill-brand text-brand" /> {p.nota}
                  </Badge>
                </div>
                <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{p.bio}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {p.cidade}, {p.estado}
                  </span>
                  <span className="font-semibold text-primary">a partir de R$ {p.precoBase}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Prestador */}
      <section className="container mx-auto px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 text-primary-foreground md:p-12">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
          <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <Badge className="bg-white/20 text-white hover:bg-white/30">Para prestadores</Badge>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Aumente sua clientela. Trabalhe quando quiser.
              </h2>
              <p className="mt-3 max-w-lg opacity-90">
                Cadastre-se grátis, crie seu perfil profissional e comece a receber solicitações
                de clientes da sua região.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button asChild size="lg" className="bg-brand text-brand-foreground hover:bg-brand/90">
                <Link to="/cadastro/prestador">Cadastrar como prestador</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <Link to="/como-funciona">Saber mais</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
