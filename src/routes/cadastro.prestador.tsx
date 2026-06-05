import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { toast } from "sonner";
import { categorias } from "@/lib/data";

export const Route = createFileRoute("/cadastro/prestador")({
  head: () => ({ meta: [{ title: "Cadastro Prestador — ServiceHub" }] }),
  component: FormPrestador,
});

function FormPrestador() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [data, setData] = useState({ nome: "", email: "", telefone: "", cidade: "", categoria: "", bio: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...data, role: "prestador" });
      toast.success("Perfil de prestador criado!");
      nav({ to: "/painel" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao cadastrar");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg border-2">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Cadastro de Prestador</h1>
            <p className="mt-1 text-sm text-muted-foreground">Conte sobre seus serviços para começar a receber clientes.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <Label>Nome / Razão social</Label>
                <Input required value={data.nome} onChange={(e) => setData({ ...data, nome: e.target.value })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>E-mail</Label>
                  <Input type="email" required value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
                </div>
                <div>
                  <Label>Telefone</Label>
                  <Input value={data.telefone} onChange={(e) => setData({ ...data, telefone: e.target.value })} placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Categoria principal</Label>
                  <Select value={data.categoria} onValueChange={(v) => setData({ ...data, categoria: v })}>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      {categorias.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.nome}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Cidade</Label>
                  <Input value={data.cidade} onChange={(e) => setData({ ...data, cidade: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Descrição dos serviços</Label>
                <Textarea rows={3} value={data.bio} onChange={(e) => setData({ ...data, bio: e.target.value })} placeholder="Conte sobre sua experiência e serviços oferecidos..." />
              </div>
              <div>
                <Label>Senha</Label>
                <Input type="password" required minLength={6} value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
              </div>
              <Button type="submit" className="w-full bg-brand text-brand-foreground hover:bg-brand/90" disabled={loading}>
                {loading ? "Criando..." : "Criar perfil"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
