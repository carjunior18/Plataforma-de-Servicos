import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Search, Star, ShieldCheck, MapPin, SlidersHorizontal, X } from "lucide-react";
import { categorias, cidades, prestadores } from "@/lib/data";
import { useMemo, useState } from "react";

type CatalogoSearch = { q?: string; categoria?: string };

export const Route = createFileRoute("/catalogo")({
  validateSearch: (s: Record<string, unknown>): CatalogoSearch => ({
    q: typeof s.q === "string" ? s.q : "",
    categoria: typeof s.categoria === "string" ? s.categoria : "",
  }),
  head: () => ({
    meta: [
      { title: "Catálogo de Serviços — ServiceHub" },
      { name: "description", content: "Encontre serviços por categoria, cidade, preço e avaliação." },
    ],
  }),
  component: Catalogo,
});

function Catalogo() {
  const { q: qInicial, categoria: catInicial } = Route.useSearch();
  const [q, setQ] = useState(qInicial ?? "");
  const [categoria, setCategoria] = useState(catInicial ?? "");
  const [cidade, setCidade] = useState("");
  const [ordenar, setOrdenar] = useState("relevancia");
  const [precoMax, setPrecoMax] = useState([300]);
  const [notaMin, setNotaMin] = useState([0]);
  const [apenasVerificados, setApenasVerificados] = useState(false);
  const [apenasDisponiveis, setApenasDisponiveis] = useState(false);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);

  const resultados = useMemo(() => {
    let arr = prestadores.filter((p) => {
      if (q && !`${p.nome} ${p.categoria} ${p.bio} ${p.servicos.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (categoria && p.categoriaSlug !== categoria) return false;
      if (cidade && p.cidade !== cidade) return false;
      if (p.precoBase > precoMax[0]) return false;
      if (p.nota < notaMin[0]) return false;
      if (apenasVerificados && !p.verificado) return false;
      if (apenasDisponiveis && !p.disponivel) return false;
      return true;
    });
    if (ordenar === "preco-asc") arr = [...arr].sort((a, b) => a.precoBase - b.precoBase);
    if (ordenar === "preco-desc") arr = [...arr].sort((a, b) => b.precoBase - a.precoBase);
    if (ordenar === "nota") arr = [...arr].sort((a, b) => b.nota - a.nota);
    if (ordenar === "avaliacoes") arr = [...arr].sort((a, b) => b.avaliacoes - a.avaliacoes);
    return arr;
  }, [q, categoria, cidade, precoMax, notaMin, apenasVerificados, apenasDisponiveis, ordenar]);

  const limpar = () => {
    setQ(""); setCategoria(""); setCidade(""); setPrecoMax([300]); setNotaMin([0]);
    setApenasVerificados(false); setApenasDisponiveis(false); setOrdenar("relevancia");
  };

  const Filtros = (
    <div className="space-y-6">
      <div>
        <Label className="mb-2 block text-sm font-semibold">Categoria</Label>
        <Select value={categoria || "all"} onValueChange={(v) => setCategoria(v === "all" ? "" : v)}>
          <SelectTrigger><SelectValue placeholder="Todas" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {categorias.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>{c.nome}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-2 block text-sm font-semibold">Cidade</Label>
        <Select value={cidade || "all"} onValueChange={(v) => setCidade(v === "all" ? "" : v)}>
          <SelectTrigger><SelectValue placeholder="Todas" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {cidades.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-2 block text-sm font-semibold">
          Preço máximo: <span className="text-primary">R$ {precoMax[0]}</span>
        </Label>
        <Slider value={precoMax} onValueChange={setPrecoMax} min={20} max={500} step={10} />
      </div>

      <div>
        <Label className="mb-2 block text-sm font-semibold">
          Nota mínima: <span className="text-primary">{notaMin[0].toFixed(1)}</span>
        </Label>
        <Slider value={notaMin} onValueChange={setNotaMin} min={0} max={5} step={0.5} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Checkbox id="verif" checked={apenasVerificados} onCheckedChange={(v) => setApenasVerificados(!!v)} />
          <Label htmlFor="verif" className="cursor-pointer text-sm">Apenas verificados</Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="disp" checked={apenasDisponiveis} onCheckedChange={(v) => setApenasDisponiveis(!!v)} />
          <Label htmlFor="disp" className="cursor-pointer text-sm">Disponíveis agora</Label>
        </div>
      </div>

      <Button onClick={limpar} variant="outline" className="w-full gap-2">
        <X className="h-4 w-4" /> Limpar filtros
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="border-b bg-gradient-to-r from-primary/5 to-brand/5">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Catálogo de Serviços</h1>
          <p className="mt-2 text-muted-foreground">
            {resultados.length} {resultados.length === 1 ? "profissional encontrado" : "profissionais encontrados"}
          </p>
          <div className="mt-6 flex gap-2 rounded-xl border bg-card p-2 shadow-sm">
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar serviços, profissionais..."
                className="border-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setFiltrosAbertos(true)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-[280px_1fr]">
        {/* Sidebar filtros desktop */}
        <aside className="hidden md:block">
          <div className="sticky top-20 rounded-2xl border bg-card p-5">
            <h3 className="mb-4 flex items-center gap-2 font-semibold">
              <SlidersHorizontal className="h-4 w-4" /> Filtros
            </h3>
            {Filtros}
          </div>
        </aside>

        {/* Drawer mobile */}
        {filtrosAbertos && (
          <div className="fixed inset-0 z-50 bg-black/50 md:hidden" onClick={() => setFiltrosAbertos(false)}>
            <div className="absolute right-0 top-0 h-full w-80 max-w-full overflow-y-auto bg-card p-5" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold">Filtros</h3>
                <Button variant="ghost" size="icon" onClick={() => setFiltrosAbertos(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {Filtros}
            </div>
          </div>
        )}

        <main>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categoria && (
                <Badge variant="secondary" className="gap-1">
                  {categorias.find((c) => c.slug === categoria)?.nome}
                  <button onClick={() => setCategoria("")}><X className="h-3 w-3" /></button>
                </Badge>
              )}
              {cidade && (
                <Badge variant="secondary" className="gap-1">
                  {cidade}
                  <button onClick={() => setCidade("")}><X className="h-3 w-3" /></button>
                </Badge>
              )}
            </div>
            <Select value={ordenar} onValueChange={setOrdenar}>
              <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevancia">Relevância</SelectItem>
                <SelectItem value="nota">Melhor avaliados</SelectItem>
                <SelectItem value="avaliacoes">Mais avaliações</SelectItem>
                <SelectItem value="preco-asc">Menor preço</SelectItem>
                <SelectItem value="preco-desc">Maior preço</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {resultados.length === 0 ? (
            <div className="rounded-2xl border bg-card p-16 text-center">
              <p className="text-lg font-semibold">Nenhum profissional encontrado</p>
              <p className="mt-2 text-sm text-muted-foreground">Tente ajustar seus filtros.</p>
              <Button onClick={limpar} variant="outline" className="mt-4">Limpar filtros</Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {resultados.map((p) => (
                <Card key={p.id} className="group overflow-hidden transition-all hover:shadow-lg">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-brand text-base font-semibold text-white">
                        {p.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="truncate font-semibold">{p.nome}</p>
                          {p.verificado && <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />}
                        </div>
                        <p className="text-xs text-muted-foreground">{p.categoria}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-brand text-brand" /> {p.nota} ({p.avaliacoes})</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.cidade}</span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{p.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {p.servicos.slice(0, 3).map((s) => (
                        <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t pt-4">
                      <div>
                        <p className="text-xs text-muted-foreground">a partir de</p>
                        <p className="font-bold text-primary">R$ {p.precoBase}</p>
                      </div>
                      <Button asChild size="sm" className="bg-brand text-brand-foreground hover:bg-brand/90">
                        <Link to="/profissionais">Ver perfil</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
