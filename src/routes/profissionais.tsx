import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, MapPin } from "lucide-react";
import { prestadores } from "@/lib/data";

export const Route = createFileRoute("/profissionais")({
  head: () => ({
    meta: [
      { title: "Profissionais — ServiceHub" },
      { name: "description", content: "Conheça os profissionais cadastrados na ServiceHub." },
    ],
  }),
  component: Profissionais,
});

function Profissionais() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="border-b bg-gradient-to-r from-primary/5 to-brand/5">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Profissionais</h1>
          <p className="mt-2 text-muted-foreground">
            {prestadores.length} profissionais cadastrados em diversas categorias.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {prestadores.map((p) => (
            <Card key={p.id} className="overflow-hidden transition-all hover:shadow-xl">
              <div className="h-2 bg-gradient-to-r from-primary to-brand" />
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-brand text-lg font-bold text-white">
                    {p.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <h3 className="font-semibold">{p.nome}</h3>
                      {p.verificado && <ShieldCheck className="h-4 w-4 text-primary" />}
                    </div>
                    <Badge variant="secondary" className="mt-1">{p.categoria}</Badge>
                  </div>
                </div>
                <p className="mt-4 line-clamp-3 text-sm text-muted-foreground">{p.bio}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-brand text-brand" /> <strong>{p.nota}</strong> <span className="text-muted-foreground">({p.avaliacoes})</span></span>
                  <span className="flex items-center gap-1 text-muted-foreground"><MapPin className="h-3 w-3" />{p.cidade}/{p.estado}</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-4">
                  <span className="text-sm font-semibold text-primary">R$ {p.precoBase}</span>
                  <Button asChild size="sm">
                    <Link to="/catalogo">Solicitar</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
